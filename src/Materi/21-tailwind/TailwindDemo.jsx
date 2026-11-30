import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import KartuProfil from './KartuProfil'
import { DAFTAR_PROFIL } from './dataProfil'

export default function TailwindDemo() {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {DAFTAR_PROFIL.map((p) => (
            <KartuProfil key={p.id} profil={p} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
