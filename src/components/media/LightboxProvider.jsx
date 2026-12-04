import { AnimatePresence } from 'framer-motion'
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Lightbox from './Lightbox'

const LightboxContext = createContext({ open: () => {} })

/** Makes `useLightbox().open(images, startIndex)` available anywhere in the app. */
export function LightboxProvider({ children }) {
  const [state, setState] = useState(null)

  const open = useCallback((items, index = 0) => setState({ items, index }), [])
  const close = useCallback(() => setState(null), [])
  const setIndex = useCallback((index) => setState((s) => (s ? { ...s, index } : s)), [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {createPortal(
        <AnimatePresence>
          {state && (
            <Lightbox key="lightbox" items={state.items} index={state.index} onIndexChange={setIndex} onClose={close} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </LightboxContext.Provider>
  )
}

export const useLightbox = () => useContext(LightboxContext)
