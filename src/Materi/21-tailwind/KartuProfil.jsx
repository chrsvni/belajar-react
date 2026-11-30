import { useState } from 'react'
import { inisial, ambilStatistik } from './dataProfil'

export default function KartuProfil({ profil }) {
  const [mengikuti, setMengikuti] = useState(false)
  const statistik = ambilStatistik(profil, mengikuti)

  return (
    <div className="box-border rounded-2xl border border-white/10 bg-surface p-5 shadow-lg shadow-black/40 transition duration-200 hover:-translate-y-1 hover:border-brand/60">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
          {inisial(profil.nama)}
        </div>
        <div>
          <p className="mb-1 text-lg font-bold text-gray-100">{profil.nama}</p>
          <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
            {profil.peran}
          </span>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2 text-center">
        {statistik.map((s) => (
          <div key={s.label} className="rounded-lg bg-white/5 p-2">
            <p className="font-bold text-gray-100">{s.nilai}</p>
            <p className="text-xs text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setMengikuti(!mengikuti)}
        className={
          'box-border w-full cursor-pointer rounded-lg border-0 px-4 py-2 text-sm font-semibold transition ' +
          (mengikuti
            ? 'bg-white/10 text-gray-200 hover:bg-white/20'
            : 'bg-brand text-white hover:bg-brand-light')
        }
      >
        {mengikuti ? 'Mengikuti' : 'Ikuti'}
      </button>
    </div>
  )
}
