import './tailwind.css'
import TailwindDemo from './TailwindDemo'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Alert from '@mui/material/Alert'

export default function Materi21() {
  return (
    <Box>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        fontWeight="bold"
        color="primary"
      >
        21. Styling dengan Tailwind CSS
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Tailwind CSS adalah CSS framework utility-first: tampilan dibuat dengan
        menggabungkan class kecil langsung di elemen JSX, dan hanya class yang
        terpakai yang masuk ke file CSS akhir.
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Praktik: Kartu Profil dengan Tailwind
        </Typography>
        <TailwindDemo />
      </Box>
    </Box>
  )
}
