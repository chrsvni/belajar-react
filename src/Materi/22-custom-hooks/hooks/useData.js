import { useEffect, useState } from 'react'

export function useData(url) {
  const [hasil, setHasil] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    if (!url) return

    let ignore = false
    console.log('🌐 [useData] meminta', url)

    fetch(url)
      .then((respons) => {
        if (!respons.ok) {
          throw new Error(
            'Gagal mengambil data (status ' + respons.status + ')'
          )
        }
        return respons.json()
      })
      .then((data) => {
        if (!ignore) setHasil({ url, data, error: null })
      })
      .catch((error) => {
        if (!ignore) setHasil({ url, data: null, error })
      })

    return () => {
      ignore = true
    }
  }, [url])

  const sudahSiap = hasil.url === url
  return {
    data: sudahSiap ? hasil.data : null,
    error: sudahSiap ? hasil.error : null,
    isLoading: Boolean(url) && !sudahSiap,
  }
}
