import { useRef, useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'

const OPSI = ['Opsi 1', 'Opsi 2', 'Opsi 3']

export default function PopoverDemo() {
  const [terbuka, setTerbuka] = useState(false)
  const [terpilih, setTerpilih] = useState('belum ada')
  const timeoutId = useRef(null)
  const tombolRef = useRef(null)

  function handleBlur() {
    timeoutId.current = setTimeout(() => setTerbuka(false))
  }

  function handleFocus() {
    clearTimeout(timeoutId.current)
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      setTerbuka(false)
      tombolRef.current.focus()
    }
  }

  function pilih(opsi) {
    setTerpilih(opsi)
    setTerbuka(false)
    tombolRef.current.focus()
  }

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Box
          onBlur={handleBlur}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          sx={{ position: 'relative', display: 'inline-block' }}
        >
          <Button
            ref={tombolRef}
            variant="outlined"
            onClick={() => setTerbuka(!terbuka)}
            aria-haspopup="true"
            aria-expanded={terbuka}
            aria-controls={terbuka ? 'daftar-opsi' : undefined}
          >
            Pilih opsi
          </Button>

          {terbuka && (
            <Paper
              elevation={3}
              sx={{ position: 'absolute', zIndex: 1, mt: 0.5, minWidth: 160 }}
            >
              <List id="daftar-opsi" dense>
                {OPSI.map((opsi) => (
                  <ListItemButton key={opsi} onClick={() => pilih(opsi)}>
                    <ListItemText primary={opsi} />
                  </ListItemButton>
                ))}
              </List>
            </Paper>
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Opsi terpilih: {terpilih}
        </Typography>
      </CardContent>
    </Card>
  )
}
