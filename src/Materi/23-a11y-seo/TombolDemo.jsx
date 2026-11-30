import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const gayaKotak = {
  display: 'inline-block',
  px: 2,
  py: 1,
  borderRadius: 1,
  bgcolor: 'grey.300',
  color: 'common.black',
  cursor: 'pointer',
  userSelect: 'none',
}

export default function TombolDemo() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const [c, setC] = useState(0)

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setB((n) => n + 1)
    }
  }

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack spacing={2}>
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
          >
            <Box onClick={() => setA(a + 1)} sx={gayaKotak}>
              1. div biasa
            </Box>
            <Typography variant="body2">
              Diklik {a}x. Dilewati oleh Tab
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
          >
            <Box
              role="button"
              tabIndex={0}
              onClick={() => setB(b + 1)}
              onKeyDown={handleKeyDown}
              sx={{
                ...gayaKotak,
                '&:focus-visible': {
                  outline: '3px solid',
                  outlineColor: 'primary.main',
                },
              }}
            >
              2. div + role + tabIndex + onKeyDown
            </Box>
            <Typography variant="body2">
              Diklik {b}x. Bisa difokuskan, tetapi kodenya panjang
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
          >
            <Button variant="contained" onClick={() => setC(c + 1)}>
              3. button asli
            </Button>
            <Typography variant="body2">
              Diklik {c}x. Fokus, Enter, dan Spasi otomatis
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}
