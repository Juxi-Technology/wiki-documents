// Cloudflare Web Analytics manual beacon for wiki.juxitech.com.
// The Web Analytics RUM site has auto_install=false; the site token belongs to that site.
// Injecting at the edge keeps the 4,785 built HTML files untouched (re-uploading them
// after a head change is slow and can exceed the Pages upload-token lifetime).
const BEACON = '<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"5e8e593d44874c6c952efcdc8846d887"}\'></script>'

export async function onRequest(context) {
  const response = await context.next()
  const contentType = response.headers.get('content-type') || ''
  if (context.request.method !== 'GET' || !contentType.includes('text/html')) return response
  if (response.status !== 200 && response.status !== 404) return response
  return new HTMLRewriter()
    .on('head', {
      element(element) {
        element.append(BEACON, { html: true })
      },
    })
    .transform(response)
}
