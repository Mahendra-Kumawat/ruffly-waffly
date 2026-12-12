import { X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { useFocusTrap } from '../lib/hooks'
import { IconButton } from './Button'

export function Drawer({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, open, onClose)
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <m.div className="absolute inset-0 bg-scrim/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <m.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={typeof title === 'string' ? title : 'Panel'}
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 right-0 bottom-0 flex w-full max-w-[440px] flex-col rounded-l-[var(--radius-lg)] bg-white shadow-[var(--shadow-drawer)] outline-none"
          >
            <div className="flex items-center justify-between gap-4 border-b px-6 py-4">
              <h2 className="text-[20px] font-semibold">{title}</h2>
              <IconButton tone="card" size="sm" aria-label="Close" onClick={onClose}>
                <X aria-hidden />
              </IconButton>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {footer && <div className="border-t px-6 py-5">{footer}</div>}
          </m.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
