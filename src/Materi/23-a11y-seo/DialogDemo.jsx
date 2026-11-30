import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'

export default function DialogDemo() {
  const [buka, setBuka] = useState(false)
  const [pesan, setPesan] = useState('')

  function handleHapus() {
    setBuka(false)
    setPesan('Akun dihapus (hanya simulasi).')
  }

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack spacing={1.5} alignItems="flex-start">
          <Button
            variant="outlined"
            color="error"
            onClick={() => setBuka(true)}
          >
            Hapus akun
          </Button>
          {pesan && (
            <Typography variant="body2" color="text.secondary">
              {pesan}
            </Typography>
          )}
        </Stack>
        <Dialog
          open={buka}
          onClose={() => setBuka(false)}
          aria-labelledby="judul-dialog"
          aria-describedby="isi-dialog"
        >
          <DialogTitle id="judul-dialog">Hapus akun?</DialogTitle>
          <DialogContent>
            <DialogContentText id="isi-dialog">
              Tindakan ini tidak bisa dibatalkan.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setBuka(false)} autoFocus>
              Batal
            </Button>
            <Button color="error" onClick={handleHapus}>
              Hapus
            </Button>
          </DialogActions>
        </Dialog>
      </CardContent>
    </Card>
  )
}
