export type WorldId = 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact'

export interface WorldPalette {
  id: WorldId
  bg: string
  ink: string
  accent: string
  extra: string
}

export const worlds: WorldPalette[] = [
  { id: 'about', bg: '#FFF8E8', ink: '#122033', accent: '#B73539', extra: '#FFD04E' },
  { id: 'skills', bg: '#F8F4E8', ink: '#25231E', accent: '#A72F20', extra: '#E5AA44' },
  { id: 'projects', bg: '#090909', ink: '#F5F5F5', accent: '#E50914', extra: '#151515' },
  { id: 'experience', bg: '#F6FAF8', ink: '#12324B', accent: '#365D75', extra: '#DDEEE9' },
  { id: 'education', bg: '#FBF5E6', ink: '#30294D', accent: '#79571F', extra: '#EAE3F6' },
  { id: 'contact', bg: '#FFF6EC', ink: '#312828', accent: '#913D34', extra: '#FFDDCE' },
]

export const worldById = (id: WorldId) => worlds.find((w) => w.id === id) as WorldPalette
