import { useEffect, useRef, useState } from 'react'
import { sanitizeHtml } from '../utils/sanitizeHtml'

const TOOLS = [
    { label: 'B', title: 'Bold', type: 'inline', tags: ['B', 'STRONG'], make: 'b', className: 'font-bold' },
    { label: 'I', title: 'Italic', type: 'inline', tags: ['I', 'EM'], make: 'i', className: 'italic' },
    { label: '• List', title: 'Bullet list', type: 'list', command: 'insertUnorderedList' },
    { label: '1. List', title: 'Numbered list', type: 'list', command: 'insertOrderedList' },
]

function findAncestor(node, tags, root) {
    while (node && node !== root) {
        if (node.nodeType === 1 && tags.includes(node.tagName)) return node
        node = node.parentNode
    }
    return null
}

export default function RichTextEditor({ value, onChange }) {
    const ref = useRef(null)
    const [hint, setHint] = useState('')

    useEffect(() => {
        if (ref.current) ref.current.innerHTML = sanitizeHtml(value)
        // set the content only once, when the editor opens
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const toggleInline = (tool) => {
        const editor = ref.current
        const selection = window.getSelection()
        if (!editor || !selection || selection.rangeCount === 0) return

        const range = selection.getRangeAt(0)
        if (!editor.contains(range.commonAncestorContainer)) {
            setHint('Click inside the box and select some text first.')
            return
        }
        if (range.collapsed) {
            setHint('Select some text first, then click the button.')
            return
        }
        setHint('')

        // if the selection is already bold or italic, remove it
        const existing = findAncestor(range.commonAncestorContainer, tool.tags, editor)
        if (existing) {
            existing.replaceWith(...existing.childNodes)
        } else {
            const wrapper = document.createElement(tool.make)
            wrapper.appendChild(range.extractContents())
            range.insertNode(wrapper)

            const newRange = document.createRange()
            newRange.selectNodeContents(wrapper)
            selection.removeAllRanges()
            selection.addRange(newRange)
        }
        onChange(editor.innerHTML)
    }

    const runList = (tool) => {
        const editor = ref.current
        if (!editor) return
        if (document.activeElement !== editor) editor.focus()
        document.execCommand(tool.command, false, null)
        onChange(editor.innerHTML)
    }

    const handleTool = (tool) => {
        if (tool.type === 'inline') toggleInline(tool)
        else runList(tool)
    }

    return (
        <div className="mt-1 rounded border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500">
            <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 p-1">
                {TOOLS.map((tool) => (
                    <button
                        key={tool.title}
                        type="button"
                        title={tool.title}
                        onMouseDown={(e) => {
                            e.preventDefault()
                            handleTool(tool)
                        }}
                        className={`rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-200 ${tool.className || ''}`}
                    >
                        {tool.label}
                    </button>
                ))}
                {hint && <span className="ml-2 text-xs text-red-600">{hint}</span>}
            </div>
            <div
                ref={ref}
                contentEditable
                suppressContentEditableWarning
                onInput={() => onChange(ref.current.innerHTML)}
                className="min-h-24 px-3 py-2 text-sm text-gray-800 outline-none [&_b]:font-bold [&_em]:italic [&_i]:italic [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pl-5"
            />
        </div>
    )
}