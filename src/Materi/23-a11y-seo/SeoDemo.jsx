import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography'
import { usePageMeta } from './hooks/usePageMeta'

const HALAMAN = [
  {
    kunci: 'beranda',
    label: 'Beranda',
    judul: 'Beranda | Toko Buku Bandung',
    deskripsi:
      'Toko buku daring dengan ribuan judul dan pengiriman ke seluruh Indonesia.',
  },
  {
    kunci: 'novel',
    label: 'Novel',
    judul: 'Novel Terlaris | Toko Buku Bandung',
    deskripsi: 'Daftar novel terlaris bulan ini lengkap dengan ulasan pembaca.',
  },
  {
    kunci: 'kontak',
    label: 'Kontak',
    judul: 'Hubungi Kami | Toko Buku Bandung',
    deskripsi:
      'Alamat toko, jam buka, dan cara menghubungi layanan pelanggan kami.',
  },
]

function Pratinjau({ halaman }) {
  usePageMeta(halaman.judul, halaman.deskripsi)

  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2" component="h3" fontWeight="bold">
        Isi head halaman ini
      </Typography>
      <Typography variant="body2">
        <strong>title:</strong> {halaman.judul}
      </Typography>
      <Typography variant="body2">
        <strong>meta description:</strong> {halaman.deskripsi}
      </Typography>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="caption" color="text.secondary" display="block">
          tokobuku.example/{halaman.kunci}
        </Typography>
        <Typography color="primary" sx={{ fontSize: 18 }}>
          {halaman.judul}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {halaman.deskripsi}
        </Typography>
      </Paper>
      <Typography variant="caption" color="text.secondary">
        Pratinjau di atas hanya ilustrasi. Mesin pencari yang menentukan apa
        yang akhirnya ditampilkan.
      </Typography>
    </Stack>
  )
}

export default function SeoDemo() {
  const [kunci, setKunci] = useState('beranda')
  const aktif = HALAMAN.find((h) => h.kunci === kunci)

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Tabs
          value={kunci}
          onChange={(_, nilai) => setKunci(nilai)}
          aria-label="Pilih halaman contoh"
        >
          {HALAMAN.map((h) => (
            <Tab
              key={h.kunci}
              label={h.label}
              value={h.kunci}
              id={'tab-' + h.kunci}
              aria-controls={'panel-' + h.kunci}
            />
          ))}
        </Tabs>

        <Box
          role="tabpanel"
          id={'panel-' + aktif.kunci}
          aria-labelledby={'tab-' + aktif.kunci}
          sx={{ pt: 2 }}
        >
          <Pratinjau key={aktif.kunci} halaman={aktif} />
        </Box>
      </CardContent>
    </Card>
  )
}
