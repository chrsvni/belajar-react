import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useOnlineStatus } from './hooks/useOnlineStatus'

function StatusBar() {
  const isOnline = useOnlineStatus()
  return (
    <Alert severity={isOnline ? 'success' : 'error'}>
      {isOnline ? 'Online' : 'Terputus dari jaringan'}
    </Alert>
  )
}

function SaveButton() {
  const isOnline = useOnlineStatus()
  const [pesan, setPesan] = useState('')

  function handleSimpan() {
    console.log('✅ Progres disimpan')
    setPesan('Progres disimpan pukul ' + new Date().toLocaleTimeString())
  }

  return (
    <Stack spacing={1} alignItems="flex-start">
      <Button variant="contained" disabled={!isOnline} onClick={handleSimpan}>
        {isOnline ? 'Simpan progres' : 'Menyambung ulang...'}
      </Button>
      {pesan && (
        <Typography variant="caption" color="text.secondary">
          {pesan}
        </Typography>
      )}
    </Stack>
  )
}

export default function StatusDemo() {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack spacing={2}>
          <StatusBar />
          <SaveButton />
        </Stack>
      </CardContent>
    </Card>
  )
}
