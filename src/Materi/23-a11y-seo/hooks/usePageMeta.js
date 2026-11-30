import { useEffect } from 'react'

export function usePageMeta(title, description) {
  useEffect(() => {
    const judulLama = document.title
    document.title = title

    let meta = document.querySelector('meta[name="description"]')
    const dibuatSendiri = !meta
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    const deskripsiLama = meta.getAttribute('content') ?? ''
    meta.setAttribute('content', description)

    return () => {
      document.title = judulLama
      if (dibuatSendiri) {
        meta.remove()
      } else {
        meta.setAttribute('content', deskripsiLama)
      }
    }
  }, [title, description])
}
