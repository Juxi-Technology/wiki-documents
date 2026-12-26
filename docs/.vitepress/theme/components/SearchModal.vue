<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'
import { trackWikiEvent } from '../analytics'

const { site, localeIndex } = useData()
const showModal = ref(false)
const query = ref('')
const selectedIndex = ref(0)
const results = ref([])
const inputRef = ref(null)
const loading = ref(false)
const loadFailed = ref(false)

let pagefind = null
let pagefindLoad = null
let lastFocused = null
let searchTimer = null
let searchTrackTimer = null
let searchSeq = 0
const trackedSearchQueries = new Set()

// Pagefind is imported only when the search UI is used, so its index never enters the initial page JS.
async function getPagefind() {
  if (pagefind) return pagefind
  if (!pagefindLoad) {
    pagefindLoad = (async () => {
      const base = site.value.base || '/'
      const url = `${base.replace(/\/$/, '')}/pagefind/pagefind.js`
      const mod = await import(/* @vite-ignore */ url)
      await mod.init()
      return mod
    })()
    pagefindLoad.catch(() => { pagefindLoad = null })
  }
  pagefind = await pagefindLoad
  return pagefind
}

function preloadSearch() {
  void getPagefind().catch((error) => {
    console.warn('Pagefind preload failed', error)
  })
}

function normalizeResultPath(url) {
  if (url.endsWith('/index.html')) return url.slice(0, -10) || '/'
  if (url.endsWith('.html')) return url.slice(0, -5)
  return url
}

async function runSearch(seq) {
  const q = query.value.trim()
  if (!q) return
  loading.value = true
  loadFailed.value = false
  try {
    const pf = await getPagefind()
    if (seq !== searchSeq) return
    const search = await pf.debouncedSearch(q, {}, 200)
    if (search === null || seq !== searchSeq) return
    const top = search.results.slice(0, 10)
    const data = await Promise.all(top.map((result) => result.data()))
    if (seq !== searchSeq) return
    results.value = data.map((result) => ({
      id: result.url,
      path: normalizeResultPath(result.url),
      title: (result.meta?.title || result.url).replace(/\u200b/g, '').trim(),
      excerpt: result.excerpt || '',
    }))
    clearTimeout(searchTrackTimer)
    searchTrackTimer = setTimeout(() => {
      if (seq === searchSeq && query.value.trim() === q && !loading.value) logSearch()
    }, 900)
  } catch (error) {
    if (seq !== searchSeq) return
    console.warn('Pagefind search failed', error)
    results.value = []
    loadFailed.value = true
  } finally {
    if (seq === searchSeq) loading.value = false
  }
}

watch(query, () => {
  selectedIndex.value = 0
  clearTimeout(searchTimer)
  clearTimeout(searchTrackTimer)
  const seq = ++searchSeq
  if (!query.value.trim()) {
    trackedSearchQueries.clear()
    results.value = []
    loading.value = false
    loadFailed.value = false
    return
  }
  results.value = []
  loading.value = true
  loadFailed.value = false
  searchTimer = setTimeout(() => { void runSearch(seq) }, 120)
})

function openSearch() {
  lastFocused = document.activeElement
  showModal.value = true
  clearTimeout(searchTrackTimer)
  trackedSearchQueries.clear()
  query.value = ''
  results.value = []
  loading.value = false
  loadFailed.value = false
  selectedIndex.value = 0
  void getPagefind().catch(() => { loadFailed.value = true })
  setTimeout(() => { inputRef.value?.focus() }, 50)
}

function closeSearch() {
  showModal.value = false
  clearTimeout(searchTrackTimer)
  trackedSearchQueries.clear()
  query.value = ''
  results.value = []
  loading.value = false
  loadFailed.value = false
  selectedIndex.value = 0
  const target = lastFocused
  lastFocused = null
  if (target && typeof target.focus === 'function') setTimeout(() => target.focus(), 0)
}

function logSearch() {
  const q = query.value.trim()
  if (!q) return
  clearTimeout(searchTrackTimer)
  if (trackedSearchQueries.has(q)) return
  trackedSearchQueries.add(q)
  trackWikiEvent('wiki_search', q, results.value.length)
}

function onSearchResultClick() {
  logSearch()
  closeSearch()
}

function onKeyDown(e) {
  if (!showModal.value) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (results.value.length) selectedIndex.value = Math.min(selectedIndex.value + 1, results.value.length - 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (results.value.length) selectedIndex.value = Math.max(selectedIndex.value - 1, 0)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    logSearch()
    if (results.value[selectedIndex.value]) {
      window.location.href = results.value[selectedIndex.value].path
      closeSearch()
    }
  } else if (e.key === 'Escape') {
    closeSearch()
  } else if (e.key === 'Tab') {
    const modal = e.currentTarget
    const focusables = [...modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.getClientRects().length > 0)
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

function onGlobalKeydown(e) {
  if (!showModal.value && !isEditing(e.target)) {
    if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault()
      openSearch()
    }
  }
}

function isEditing(target) {
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

onMounted(() => {
  document.addEventListener('keydown', onGlobalKeydown)
})
onUnmounted(() => {
  clearTimeout(searchTimer)
  clearTimeout(searchTrackTimer)
  document.removeEventListener('keydown', onGlobalKeydown)
})

const PLACEHOLDERS = {
  'zh-hans': '搜索文档...',
  'zh-hant': '搜尋文件...',
  ja: 'ドキュメントを検索...',
  ko: '문서 검색...',
  de: 'Dokumente durchsuchen...',
  fr: 'Rechercher...',
  es: 'Buscar documentos...',
  it: 'Cerca documenti...',
  'pt-br': 'Pesquisar documentos...',
  'pt-pt': 'Pesquisar documentos...',
}
const NO_RESULTS = {
  'zh-hans': '无匹配结果',
  'zh-hant': '無匹配結果',
  ja: '一致する結果がありません',
  ko: '검색 결과가 없습니다',
  de: 'Keine Ergebnisse gefunden',
  fr: 'Aucun résultat',
  es: 'Sin resultados',
  it: 'Nessun risultato',
  'pt-br': 'Nenhum resultado',
  'pt-pt': 'Nenhum resultado',
}
const SEARCHING = {
  'zh-hans': '搜索中…',
  'zh-hant': '搜尋中…',
  ja: '検索中…',
  ko: '검색 중…',
  de: 'Suche läuft…',
  fr: 'Recherche…',
  es: 'Buscando…',
  it: 'Ricerca in corso…',
  'pt-br': 'Pesquisando…',
  'pt-pt': 'Pesquisando…',
}
const SEARCH_ERROR = {
  'zh-hans': '搜索暂时不可用，请刷新页面后重试。',
  'zh-hant': '搜尋暫時無法使用，請重新整理後再試。',
  ja: '検索を利用できません。ページを再読み込みして再試行してください。',
  ko: '검색을 사용할 수 없습니다. 페이지를 새로고침한 후 다시 시도하세요.',
  de: 'Die Suche ist derzeit nicht verfügbar. Bitte neu laden.',
  fr: 'La recherche est indisponible. Veuillez recharger la page.',
  es: 'La búsqueda no está disponible. Recarga la página.',
  it: 'La ricerca non è disponibile. Ricarica la pagina.',
  'pt-br': 'A pesquisa não está disponível. Recarregue a página.',
  'pt-pt': 'A pesquisa não está disponível. Recarregue a página.',
}

const placeholder = computed(() => PLACEHOLDERS[localeIndex.value] || 'Search docs...')
const CLOSE_LABELS = {
  'zh-hans': '关闭搜索', 'zh-hant': '關閉搜尋', ja: '検索を閉じる', ko: '검색 닫기', de: 'Suche schließen',
  fr: 'Fermer la recherche', es: 'Cerrar búsqueda', it: 'Chiudi ricerca', 'pt-br': 'Fechar pesquisa', 'pt-pt': 'Fechar pesquisa',
}
const closeLabel = computed(() => CLOSE_LABELS[localeIndex.value] || 'Close search')
const noResultsText = computed(() => NO_RESULTS[localeIndex.value] || 'No results found')
const searchingText = computed(() => SEARCHING[localeIndex.value] || 'Searching…')
const errorText = computed(() => SEARCH_ERROR[localeIndex.value] || 'Search is currently unavailable. Please reload the page.')
</script>

<template>
  <!-- 导航栏搜索按钮 -->
  <button type="button" class="search-trigger" @click="openSearch" @mouseenter="preloadSearch" title="Search ( / or Ctrl/Cmd+K )" :aria-label="placeholder">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="6" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
    <span class="search-hint" aria-hidden="true">/</span>
  </button>

  <!-- 搜索弹窗遮罩 -->
  <Teleport to="body">
    <div v-if="showModal" class="search-overlay" @click.self="closeSearch">
      <div class="search-modal" role="dialog" aria-modal="true" :aria-label="placeholder" @keydown="onKeyDown">
        <div class="search-input-wrapper">
          <svg class="search-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="6" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            :placeholder="placeholder"
            :aria-label="placeholder"
            class="search-modal-input"
          />
          <button type="button" class="search-close-btn" :aria-label="closeLabel" @click="closeSearch">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div class="search-results" v-if="results.length > 0">
          <a
            v-for="(result, i) in results"
            :key="result.id"
            :href="result.path"
            :class="['search-result', { selected: i === selectedIndex }]"
            @click="onSearchResultClick"
          >
            <span class="result-title">{{ result.title || result.path }}</span>
            <span class="result-excerpt" v-html="result.excerpt"></span>
            <span class="result-path">{{ result.path }}</span>
          </a>
        </div>
        <div class="search-empty" v-else-if="loading">
          {{ searchingText }}
        </div>
        <div class="search-empty" v-else-if="loadFailed">
          {{ errorText }}
        </div>
        <div class="search-empty" v-else-if="query">
          {{ noResultsText }}
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.search-trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-gutter);
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
  color: var(--vp-c-text-2);
  transition: all 0.2s;
  min-width: 120px;
  justify-content: space-between;
  font: inherit;
  text-align: left;
}

.search-trigger:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

/* <1280:导航空间紧张,压缩为纯图标按钮并隐藏 "/" 提示,
   为菜单平铺(960 起需容纳全部 11 种语言)+ 图标组让出空间 */
@media (max-width: 1279px) {
  .search-trigger {
    min-width: 0;
    padding: 6px 10px;
  }
  .search-hint {
    display: none;
  }
}

.search-trigger:hover {
  border-color: var(--vp-c-brand);
  color: var(--vp-c-text-1);
}

.search-hint {
  font-size: 12px;
  padding: 2px 6px;
  border: 1px solid var(--vp-c-gutter);
  border-radius: 4px;
  color: var(--vp-c-text-2);
}

.search-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  display: flex;
  justify-content: center;
  padding-top: 15vh;
}

.search-modal {
  width: 560px;
  max-width: calc(100vw - 32px);
  max-height: 70vh;
  background: var(--vp-c-bg);
  border-radius: 12px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-self: flex-start;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--vp-c-gutter);
}

.search-input-wrapper:focus-within {
  box-shadow: inset 0 -2px 0 var(--vp-c-brand-1);
}

.search-input-icon {
  color: var(--vp-c-text-3);
  flex-shrink: 0;
}

.search-modal-input {
  flex: 1;
  border: none;
  outline: none;
  background: none;
  font-size: 16px;
  color: var(--vp-c-text-1);
}

.search-modal-input::placeholder {
  color: var(--vp-c-text-2);
}

.search-close-btn {
  border: none;
  background: none;
  color: var(--vp-c-text-2);
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
}

.search-close-btn:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
}

.search-results {
  overflow-y: auto;
  padding: 8px;
}

.search-result {
  display: flex;
  flex-direction: column;
  padding: 10px 12px;
  border-radius: 6px;
  text-decoration: none;
  color: inherit;
  transition: background 0.15s;
}

.search-result:hover,
.search-result.selected {
  background: var(--vp-c-brand-soft);
}

.result-title {
  font-weight: 500;
  font-size: 14px;
  color: var(--vp-c-text-1);
}

.result-excerpt {
  margin-top: 4px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.result-excerpt :deep(mark) {
  background: var(--vp-c-brand-soft);
  color: inherit;
  border-radius: 2px;
  padding: 0 2px;
}

.result-path {
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

.search-empty {
  padding: 32px 16px;
  text-align: center;
  color: var(--vp-c-text-3);
  font-size: 14px;
}
</style>
