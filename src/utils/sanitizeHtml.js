const ALLOWED = new Set([
    'B', 'STRONG', 'I', 'EM', 'U', 'UL', 'OL', 'LI', 'BR', 'P', 'DIV',
])
const DROP = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED'])

function clean(parent) {
    for (const child of [...parent.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) continue

        if (child.nodeType !== Node.ELEMENT_NODE || DROP.has(child.tagName)) {
            child.remove()
            continue
        }

        clean(child)

        if (ALLOWED.has(child.tagName)) {
            for (const attr of [...child.attributes]) {
                child.removeAttribute(attr.name)
            }
        } else {
            child.replaceWith(...child.childNodes)
        }
    }
}

export function sanitizeHtml(html) {
    if (!html) return ''
    const doc = new DOMParser().parseFromString(html, 'text/html')
    clean(doc.body)
    return doc.body.innerHTML
}