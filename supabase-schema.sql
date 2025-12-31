-- Life Stages App Database Schema
-- Run this in your Supabase SQL editor

-- Themes table (7 universal themes)
CREATE TABLE themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_vi TEXT,
  name_he TEXT,
  name_ar TEXT,
  name_es TEXT,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily content for each religion/language/theme combination
CREATE TABLE daily_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  theme_id UUID REFERENCES themes(id) ON DELETE CASCADE,
  religion TEXT NOT NULL CHECK (religion IN ('buddhism', 'judaism', 'islam', 'bible', 'catholic')),
  language TEXT NOT NULL CHECK (language IN ('en', 'vi', 'he', 'ar', 'es')),
  original_text TEXT NOT NULL,
  original_source TEXT NOT NULL,
  friendly_text TEXT NOT NULL,
  audio_url TEXT,
  images TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(theme_id, religion, language)
);

-- Meditation images pool (shared across all religions)
CREATE TABLE meditation_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  religion TEXT NOT NULL CHECK (religion IN ('buddhism', 'judaism', 'islam', 'bible', 'catholic')),
  url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meditation music tracks (shared)
CREATE TABLE meditation_music (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  url TEXT NOT NULL,
  duration_seconds INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_daily_content_theme ON daily_content(theme_id);
CREATE INDEX idx_daily_content_religion_language ON daily_content(religion, language);
CREATE INDEX idx_themes_day ON themes(day_of_week);
CREATE INDEX idx_meditation_images_religion ON meditation_images(religion);

-- Insert the 7 themes
INSERT INTO themes (name, name_vi, day_of_week) VALUES
  ('Compassion', 'Lòng Từ Bi', 0),
  ('Gratitude', 'Lòng Biết Ơn', 1),
  ('Patience', 'Kiên Nhẫn', 2),
  ('Forgiveness', 'Sự Tha Thứ', 3),
  ('Hope', 'Hy Vọng', 4),
  ('Humility', 'Khiêm Tốn', 5),
  ('Peace', 'Bình An', 6);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE themes ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE meditation_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE meditation_music ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public read access" ON themes FOR SELECT USING (true);
CREATE POLICY "Public read access" ON daily_content FOR SELECT USING (true);
CREATE POLICY "Public read access" ON meditation_images FOR SELECT USING (true);
CREATE POLICY "Public read access" ON meditation_music FOR SELECT USING (true);
