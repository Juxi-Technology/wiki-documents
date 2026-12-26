<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

const { localeIndex, frontmatter, page } = useData()

const SITE_URL = 'https://www.juxitech.com'

// 产品路径 → Shopify 商品路径映射(不含语言前缀,由 localePrefix 拼接)
const PRODUCT_MAP = [
  { match: 'so-arm101-amazinghand', path: 'products/so-arm101-amazinghand-open-source-dexterous-hand-robotic-arm' },
  { match: 'so-arm101', path: 'products/so-arm101-developers-kit' },
  { match: 'esp32-nanocam', path: 'products/esp32-s3-wifi-video-module' },
  { match: 'amazing-hand', path: 'products/amazinghand' },
  { match: 'lekiwi', path: 'products/lekiwi-embodied-intelligence-mobile-robotic-car' },
  { match: 'pincopen', path: 'products/pincopen-open-source-parallel-gripper' },
  { match: 'jetson-orin-radiator', path: 'products/jetson-orin-radiator' },
  { match: 'imu', path: 'products/imu-module-ahrs-attitude-and-heading-angle-sensor' },
  { match: 'KWS', path: 'products/ai-voice-recognition-module' },
  { match: 'feetech', path: 'products/feetech-scs0009-serial-bus-servo' },
  { match: '2dof-camera-gimbal', path: 'products/2-dof-servo-pan-tilt-unit' },
  { match: 'heart-rate-spo2', path: 'products/heart-rate-spo2-sensor-module' },
  { match: '0.91-oled', path: 'collections/all' },
  { match: '4k-hdmi', path: 'products/4k-hd-hdmi-capture-card' },
  { match: 'kvm-switch', path: 'products/4-in-1-kvm-switch-hub-ttl-serial-bluetooth-docking-station' },
  { match: 'usb-audio-card', path: 'products/usb-2-0-driver-free-sound-card-onboard-mic-speaker-for-ai-voice-interaction' },
  { match: 'jetson-csi', path: 'collections/edge-computing' },
  { match: 'usb-auto-focus', path: 'collections/perception' },
]

// Shopify 语言前缀:Wiki locale → Shopify 语言
// 9 语言全显式:Shopify root 按访客浏览器语言 302,不能当静态链接
// (zh-hans → zh-hans/;zh-hant → zh-hant/;ja/ko/de/fr/es/it 各自目录;en root → 无前缀)
const localePrefix = computed(() => {
  const dirs = {
    'zh-hans': 'zh-hans/',
    'zh-hant': 'zh-hant/',
    ja: 'ja/',
    ko: 'ko/',
    de: 'de/',
    fr: 'fr/',
    es: 'es/',
    it: 'it/',
    'pt-br': 'pt/', // Shopify pt = 巴西葡语
    'pt-pt': '', // Shopify 无欧洲葡语:pt-pt 页面 → 英文店(root)
  }
  return dirs[localeIndex.value] || ''
})

// 根据当前页面路径匹配产品购买链接(带语言前缀)
const matched = computed(() => {
  const path = page.value.relativePath
  return PRODUCT_MAP.find((p) => path.includes(p.match))
})
// 商店链接带 UTM:wiki → 商店的下单归因(与产品中心卡片的购买按钮同一约定)
const utm = computed(() =>
  matched.value
    ? `?utm_source=wiki&utm_medium=referral&utm_campaign=product-page&utm_content=${encodeURIComponent(matched.value.match)}`
    : '',
)
const productUrl = computed(() => `${SITE_URL}/${localePrefix.value}${matched.value ? matched.value.path : ''}${utm.value}`)

// 官网链接同样带语言前缀
const siteUrl = computed(() => `${SITE_URL}/${localePrefix.value}`)

// 栏目判定:跳过语言前缀段(topics/tech 等非产品栏目不显示购买条,
// 否则"购买此产品"无上下文且按钮落空)
const NON_PRODUCT_SECTIONS = ['topics', 'tech', 'community', 'cases', 'about', 'downloads']
const isVisible = computed(() => {
  if (frontmatter.value.purchase === false) return false
  if (page.value.relativePath.endsWith('index.md')) return false
  const segs = page.value.relativePath.split('/')
  const section = localeIndex.value === 'root' ? segs[0] : segs[1]
  return !NON_PRODUCT_SECTIONS.includes(section)
})

const copy = computed(() => {
  const T = {
    'zh-hans': { buy: '购买此产品', store: '官方商城', site: '官方网站' },
    'zh-hant': { buy: '購買此產品', store: '官方商城', site: '官方網站' },
    ja: { buy: 'この製品を購入', store: '公式ストア', site: '公式サイト' },
    ko: { buy: '이 제품 구매', store: '공식 스토어', site: '공식 웹사이트' },
    de: { buy: 'Dieses Produkt kaufen', store: 'Offizieller Shop', site: 'Offizielle Website' },
    fr: { buy: 'Acheter ce produit', store: 'Boutique officielle', site: 'Site officiel' },
    es: { buy: 'Comprar este producto', store: 'Tienda oficial', site: 'Sitio web oficial' },
    it: { buy: 'Acquista questo prodotto', store: 'Negozio ufficiale', site: 'Sito ufficiale' },
    'pt-br': { buy: 'Compre este produto', store: 'Loja oficial', site: 'Site oficial' },
    'pt-pt': { buy: 'Compre este produto', store: 'Loja oficial', site: 'Site oficial' },
  }
  return T[localeIndex.value] || { buy: 'Buy This Product', store: 'Official Store', site: 'Official Website' }
})
const linksLabel = computed(() => ({
  'zh-hans': '购买与官网链接', 'zh-hant': '購買與官網連結', ja: '購入・公式サイトへのリンク', ko: '구매 및 공식 사이트 링크',
  de: 'Kauf- und Website-Links', fr: 'Liens d’achat et du site officiel', es: 'Enlaces de compra y sitio oficial',
  it: 'Link per acquisto e sito ufficiale', 'pt-br': 'Links de compra e site oficial', 'pt-pt': 'Ligações de compra e site oficial',
}[localeIndex.value] || 'Purchase and website links'))
</script>

<template>
  <aside v-if="isVisible" class="purchase-bar" :aria-label="linksLabel">
    <span v-if="matched" class="purchase-text">{{ copy.buy }}</span>
    <a v-if="matched" :href="productUrl" target="_blank" rel="noopener" class="purchase-btn primary">{{ copy.store }}</a>
    <a :href="siteUrl" target="_blank" rel="noopener" class="purchase-btn">{{ copy.site }}</a>
  </aside>
</template>

<style scoped>
.purchase-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 24px 0;
  padding: 16px 20px;
  border: 1px solid var(--vp-c-gutter);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.purchase-text {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.purchase-btn {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  border: 1px solid var(--vp-c-gutter);
  color: var(--vp-c-text-1);
  transition: all 0.2s;
}

.purchase-btn.primary {
  background-color: #1e3a5f;
  border-color: #1e3a5f;
  color: #ffffff;
}

.purchase-btn.primary:hover {
  background-color: #152a45;
}

.purchase-btn:not(.primary):hover {
  border-color: var(--vp-c-brand);
  color: var(--vp-c-brand);
}
</style>
