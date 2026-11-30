import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Alert from '@mui/material/Alert'
import StatusDemo from './StatusDemo'
import FormDemo from './FormDemo'
import DataDemo from './DataDemo'

export default function Materi22() {
  return (
    <Box>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        fontWeight="bold"
        color="primary"
      >
        22. Custom Hooks
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Custom hook adalah fungsi berawalan use yang memanggil Hook lain,
        sehingga logika yang memakai state dan Effect bisa dipakai ulang di
        banyak komponen tanpa menyalin kode. Yang dibagikan adalah logikanya,
        bukan state-nya.
      </Typography>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Praktik 1: useOnlineStatus (satu logika, dua komponen)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          StatusBar dan SaveButton memanggil hook yang sama. Matikan jaringan,
          lalu lihat keduanya berubah.
        </Typography>
        <StatusDemo />
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Praktik 2: useFormInput (logika dibagikan, state tidak)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Hook yang sama dipanggil dua kali. Mengetik di satu kolom tidak
          mengubah kolom lain.
        </Typography>
        <FormDemo />
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Praktik 3: useData (nilai reaktif antar hook)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Hasil hook pertama menjadi masukan hook kedua. Pilih Pokémon dan amati
          urutan permintaannya.
        </Typography>
        <DataDemo />
      </Box>
    </Box>
  )
}
