const ALLOWED = new Set([
    'B', 'STRONG', 'I', 'EM', 'U', 'UL', 'OL', 'LI', 'BR', 'P', 'DIV',
])
const DROP = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED'])

function isBoldStyle(el) {
    const weight = el.style?.fontWeight
    return weight === 'bold' || weight === 'bolder' || Number(weight) >= 600
}

function isItalicStyle(el) {
    return el.style?.fontStyle === 'italic'
}

function wrap(el, tagName) {
    const wrapper = el.ownerDocument.createElement(tagName)
    wrapper.append(...el.childNodes)
    el.append(wrapper)
}

function clean(parent) {
    for (const child of [...parent.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) continue

        if (child.nodeType !== Node.ELEMENT_NODE || DROP.has(child.tagName)) {
            child.remove()
            continue
        }

        // some browsers write bold or italic as an inline style on a span
        if (!ALLOWED.has(child.tagName)) {
            if (isBoldStyle(child)) wrap(child, 'b')
            if (isItalicStyle(child)) wrap(child, 'i')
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