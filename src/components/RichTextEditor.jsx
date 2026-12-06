import { useEffect, useRef } from 'react'
import { sanitizeHtml } from '../utils/sanitizeHtml'

const TOOLS = [
    { label: 'B', title: 'Bold', command: 'bold', className: 'font-bold' },
    { label: 'I', title: 'Italic', command: 'italic', className: 'italic' },
    { label: '• List', title: 'Bullet list', command: 'insertUnorderedList' },
    { label: '1. List', title: 'Numbered list', command: 'insertOrderedList' },
]

export default function RichTextEditor({ value, onChange }) {
    const ref = useRef(null)

    useEffect(() => {
        if (ref.current) ref.current.innerHTML = sanitizeHtml(value)
        // set the content only once, when the editor opens
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const run = (command) => {
        document.execCommand(command)
        onChange(ref.current.innerHTML)
    }

    return (
        <div className="mt-1 rounded border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500">
            <div className="flex gap-1 border-b border-gray-200 bg-gray-50 p-1">
                {TOOLS.map((tool) => (
                    <button
                        key={tool.command}
                        type="button"
                        title={tool.title}
                        onMouseDown={(e) => {
                            e.preventDefault()
                            run(tool.command)
                        }}
                        className={`rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-200 ${tool.className || ''}`}
                    >
                        {tool.label}
                    </button>
                ))}
            </div>
            <div
                ref={ref}
                contentEditable
                suppressContentEditableWarning
                onInput={() => onChange(ref.current.innerHTML)}
                className="min-h-24 px-3 py-2 text-sm text-gray-800 outline-none [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
            />
        </div>
    )
}