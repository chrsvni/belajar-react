import { useRef } from 'react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Alert from '@mui/material/Alert'
import Link from '@mui/material/Link'
import TombolDemo from './TombolDemo'
import FormDaftar from './FormDaftar'
import PopoverDemo from './PopoverDemo'
import DialogDemo from './DialogDemo'
import SeoDemo from './SeoDemo'

export default function Materi23() {
  const kontenRef = useRef(null)

  // Pindahkan fokus ke konten tanpa mengubah hash URL
  function lewatiKeKonten(e) {
    e.preventDefault()
    kontenRef.current.focus()
  }

  return (
    <Box>
      {/* Skip link: tersembunyi di luar layar, muncul saat menerima fokus keyboard */}
      <Link
        href="#konten-materi-23"
        onClick={lewatiKeKonten}
        sx={{
          position: 'absolute',
          left: -9999,
          top: 8,
          zIndex: 1300,
          px: 2,
          py: 1,
          borderRadius: 1,
          bgcolor: 'background.paper',
          '&:focus': { left: 16 },
        }}
      >
        Lewati ke konten utama
      </Link>

      {/*
              Di aplikasi nyata, pembungkus utama sebaiknya <main>. Karena App.jsx mungkin sudah
              punya <main>, demo ini memakai <section> dengan aria-labelledby.
              tabIndex={-1} membuatnya bisa difokuskan lewat kode (tidak lewat Tab).
            */}
      <Box
        component="section"
        id="konten-materi-23"
        ref={kontenRef}
        tabIndex={-1}
        aria-labelledby="judul-materi-23"
        sx={{ outline: 'none' }}
      >
        <Typography
          id="judul-materi-23"
          variant="h4"
          component="h1"
          gutterBottom
          fontWeight="bold"
          color="primary"
        >
          23. Accessibility (a11y) dan SEO
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Aksesibilitas membuat aplikasi bisa dipakai semua orang, termasuk
          pengguna keyboard dan pembaca layar. SEO membuat halaman bisa
          ditemukan dan dipahami mesin pencari. Keduanya bertumpu pada HTML yang
          bermakna.
        </Typography>

        <Alert severity="info" sx={{ mb: 4 }}>
          Untuk mencoba demo ini, letakkan mouse di samping dan operasikan
          halaman hanya dengan keyboard: Tab, Shift+Tab, Enter, Spasi, dan
          Escape.
        </Alert>

        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h6"
            component="h2"
            fontWeight="bold"
            gutterBottom
          >
            Praktik 1: Elemen yang tepat (div vs button)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Tiga cara membuat elemen yang bisa diklik. Coba jangkau
            masing-masing dengan Tab.
          </Typography>
          <TombolDemo />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h6"
            component="h2"
            fontWeight="bold"
            gutterBottom
          >
            Praktik 2: Form dengan label, error, dan fokus
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Kirim form dalam keadaan kosong, lalu amati ke mana fokus berpindah.
          </Typography>
          <FormDaftar />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h6"
            component="h2"
            fontWeight="bold"
            gutterBottom
          >
            Praktik 3: Popover yang bisa dipakai keyboard
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Buka dengan Enter, jelajahi opsi dengan Tab, tutup dengan Escape
            atau dengan Tab ke luar.
          </Typography>
          <PopoverDemo />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h6"
            component="h2"
            fontWeight="bold"
            gutterBottom
          >
            Praktik 4: Dialog dan manajemen fokus
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Perhatikan fokus awal, fokus yang terkurung, dan ke mana fokus
            kembali saat dialog ditutup.
          </Typography>
          <DialogDemo />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h6"
            component="h2"
            fontWeight="bold"
            gutterBottom
          >
            Praktik 5: Metadata halaman (SEO)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Ganti halaman, lalu perhatikan judul tab browser dan isi head di
            DevTools.
          </Typography>
          <SeoDemo />
        </Box>
      </Box>
    </Box>
  )
}
