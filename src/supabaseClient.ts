import { createClient } from '@supabase/supabase-js'

// On met les valeurs en DUR pour être sûr que ça marche
const supabaseUrl = 'https://eqlusgtbyofysjxhjeld.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxbHVzZ3RieW9meXNqeGhqZWxkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTg0NzQsImV4cCI6MjA4Njg5NDQ3NH0.e4qRaQ752duy1HnCri7sRJVlb2FrUzjMWNcJ2vfVaBo'

export const supabase = createClient(supabaseUrl, supabaseKey)

