import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://myniqcpsousqgacctdbe.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15bmlxY3Bzb3VzcWdhY2N0ZGJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxNTc0NDgsImV4cCI6MjA5NTczMzQ0OH0.PSPqozE8Q134rFbVmfQmikRdJvLZBirNyvRjQ23yTTs'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
