import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useFormInput } from './hooks/useFormInput'

export default function FormDemo() {
  const namaDepan = useFormInput('Mary')
  const namaBelakang = useFormInput('Poppins')

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack spacing={2}>
          <TextField label="Nama depan" size="small" {...namaDepan} />
          <TextField label="Nama belakang" size="small" {...namaBelakang} />
          <Typography fontWeight="bold">
            Selamat pagi, {namaDepan.value} {namaBelakang.value}.
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}
