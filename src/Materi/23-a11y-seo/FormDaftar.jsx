import { useRef, useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

export default function FormDaftar() {
  const [nilai, setNilai] = useState({ nama: '', email: '' })
  const [galat, setGalat] = useState({})
  const [berhasil, setBerhasil] = useState(false)

  const namaRef = useRef(null)
  const emailRef = useRef(null)

  function handleUbah(e) {
    setNilai({ ...nilai, [e.target.name]: e.target.value })
  }

  function validasi() {
    const hasil = {}
    if (!nilai.nama.trim()) {
      hasil.nama = 'Nama wajib diisi.'
    }
    if (!/^\S+@\S+\.\S+$/.test(nilai.email)) {
      hasil.email = 'Masukkan email yang valid, contoh: nama@contoh.com.'
    }
    return hasil
  }

  function handleSubmit(e) {
    e.preventDefault()
    const hasil = validasi()
    setGalat(hasil)
    setBerhasil(false)

    if (hasil.nama) {
      namaRef.current.focus()
      return
    }
    if (hasil.email) {
      emailRef.current.focus()
      return
    }
    setBerhasil(true)
  }

  const jumlahGalat = Object.keys(galat).length

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Form pendaftaran"
        >
          <Stack spacing={2}>
            {jumlahGalat > 0 && (
              <Alert severity="error">
                Ada {jumlahGalat} isian yang perlu diperbaiki.
              </Alert>
            )}
            {berhasil && (
              <Alert severity="success" role="status">
                Pendaftaran berhasil.
              </Alert>
            )}
            <TextField
              id="nama"
              name="nama"
              label="Nama lengkap"
              autoComplete="name"
              required
              size="small"
              value={nilai.nama}
              onChange={handleUbah}
              error={Boolean(galat.nama)}
              helperText={galat.nama || 'Tuliskan nama sesuai identitas.'}
              inputRef={namaRef}
            />
            <TextField
              id="email"
              name="email"
              type="email"
              label="Email"
              autoComplete="email"
              required
              size="small"
              value={nilai.email}
              onChange={handleUbah}
              error={Boolean(galat.email)}
              helperText={galat.email || 'Kami tidak membagikan email kamu.'}
              inputRef={emailRef}
            />

            <Box>
              <Button type="submit" variant="contained">
                Daftar
              </Button>
            </Box>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  )
}
