import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Alert from '@mui/material/Alert'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import { useData } from './hooks/useData'

const BASE_URL = 'https://pokeapi.co/api/v2'

const PILIHAN = [
  { label: 'Bulbasaur', id: '1' },
  { label: 'Charmander', id: '4' },
  { label: 'Squirtle', id: '7' },
  { label: 'Tidak ada (gagal)', id: 'tidak-ada' },
]

function kapital(teks) {
  return teks.charAt(0).toUpperCase() + teks.slice(1)
}

export default function DataDemo() {
  const [id, setId] = useState('1')

  const pokemon = useData(BASE_URL + '/pokemon/' + id)

  const spesies = useData(pokemon.data ? pokemon.data.species.url : null)

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack spacing={2.5}>
          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
            {PILIHAN.map((p) => (
              <Button
                key={p.id}
                variant={id === p.id ? 'contained' : 'outlined'}
                color={p.id === 'tidak-ada' ? 'error' : 'primary'}
                onClick={() => setId(p.id)}
              >
                {p.label}
              </Button>
            ))}
          </Stack>

          <Divider />

          {pokemon.error && (
            <Alert severity="error">{pokemon.error.message}</Alert>
          )}

          {pokemon.isLoading && (
            <Stack direction="row" spacing={1.5} alignItems="center">
              <CircularProgress size={24} />
              <Typography color="text.secondary">Memuat Pokémon...</Typography>
            </Stack>
          )}

          {pokemon.data && (
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                component="img"
                src={pokemon.data.sprites.front_default}
                alt={pokemon.data.name}
                sx={{ width: 96, height: 96, imageRendering: 'pixelated' }}
              />
              <Stack spacing={0.5}>
                <Typography fontWeight="bold">
                  #{pokemon.data.id} {kapital(pokemon.data.name)}
                </Typography>
                <Stack direction="row" spacing={0.5}>
                  {pokemon.data.types.map((t) => (
                    <Chip key={t.type.name} label={t.type.name} size="small" />
                  ))}
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Tinggi {pokemon.data.height} | Berat {pokemon.data.weight}
                </Typography>
              </Stack>
            </Stack>
          )}

          {pokemon.data && spesies.isLoading && (
            <Typography variant="caption" color="text.secondary">
              Memuat info spesies...
            </Typography>
          )}
          {spesies.error && (
            <Alert severity="warning">{spesies.error.message}</Alert>
          )}
          {spesies.data && (
            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
              <Chip
                label={'Warna: ' + spesies.data.color.name}
                size="small"
                variant="outlined"
              />
              <Chip
                label={'Generasi: ' + spesies.data.generation.name}
                size="small"
                variant="outlined"
              />
              <Chip
                label={
                  spesies.data.is_legendary ? 'Legendaris' : 'Bukan legendaris'
                }
                size="small"
                variant="outlined"
              />
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}
