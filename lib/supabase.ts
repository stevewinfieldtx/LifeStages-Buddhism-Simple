import { createClient } from '@supabase/supabase-js'
import { DailyContent, Religion, Language, Theme, MeditationPool } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Get today's theme
export async function getTodayTheme(): Promise<Theme | null> {
  const dayOfWeek = new Date().getDay()
  
  const { data, error } = await supabase
    .from('themes')
    .select('*')
    .eq('day_of_week', dayOfWeek)
    .single()
  
  if (error) {
    console.error('Error fetching theme:', error)
    return null
  }
  
  return data
}

// Get content for a specific religion/language/theme
export async function getDailyContent(
  themeId: string,
  religion: Religion,
  language: Language
): Promise<DailyContent | null> {
  const { data, error } = await supabase
    .from('daily_content')
    .select('*')
    .eq('theme_id', themeId)
    .eq('religion', religion)
    .eq('language', language)
    .single()
  
  if (error) {
    console.error('Error fetching content:', error)
    return null
  }
  
  return data
}

// Get all content for a theme (cross-faith view)
export async function getAllContentForTheme(
  themeId: string,
  language: Language = 'en'
): Promise<DailyContent[]> {
  const { data, error } = await supabase
    .from('daily_content')
    .select('*')
    .eq('theme_id', themeId)
    .eq('language', language)
  
  if (error) {
    console.error('Error fetching all content:', error)
    return []
  }
  
  return data || []
}

// Get meditation pool (shared across all religions)
export async function getMeditationPool(): Promise<MeditationPool> {
  const { data: imagesData, error: imagesError } = await supabase
    .from('meditation_images')
    .select('url')
    .order('religion')
  
  const { data: musicData, error: musicError } = await supabase
    .from('meditation_music')
    .select('url')
  
  if (imagesError || musicError) {
    console.error('Error fetching meditation pool:', imagesError || musicError)
    return { images: [], music_tracks: [] }
  }
  
  return {
    images: imagesData?.map(i => i.url) || [],
    music_tracks: musicData?.map(m => m.url) || []
  }
}

// Get content for all 7 days (for a specific religion/language)
export async function getWeekContent(
  religion: Religion,
  language: Language
): Promise<DailyContent[]> {
  const { data, error } = await supabase
    .from('daily_content')
    .select(`
      *,
      themes (
        name,
        day_of_week
      )
    `)
    .eq('religion', religion)
    .eq('language', language)
    .order('themes(day_of_week)')
  
  if (error) {
    console.error('Error fetching week content:', error)
    return []
  }
  
  return data || []
}
