export const DAFTAR_PROFIL = [
  {
    id: 1,
    nama: 'Siti Rahma',
    peran: 'Frontend Developer',
    proyek: 12,
    pengikut: 340,
    bintang: 58,
  },
  {
    id: 2,
    nama: 'Budi Santoso',
    peran: 'Backend Developer',
    proyek: 8,
    pengikut: 215,
    bintang: 41,
  },
  {
    id: 3,
    nama: 'Dewi Lestari',
    peran: 'UI Designer',
    proyek: 15,
    pengikut: 520,
    bintang: 97,
  },
]

export function inisial(nama) {
  return nama
    .split(' ')
    .map((kata) => kata.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function ambilStatistik(profil, mengikuti) {
  return [
    { label: 'Proyek', nilai: profil.proyek },
    { label: 'Pengikut', nilai: profil.pengikut + (mengikuti ? 1 : 0) },
    { label: 'Bintang', nilai: profil.bintang },
  ]
}
