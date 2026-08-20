import { useState } from 'react'

export default function Tooltip({ text, children, position = 'top' }) {
  const [show, setShow] = useState(false)
  const pos = position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
  return (
    <div className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div className={`absolute ${pos} left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 bg-surface-700 text-white text-xs rounded-lg whitespace-nowrap shadow-lg`}>
          {text}
        </div>
      )}
    </div>
  )
}
