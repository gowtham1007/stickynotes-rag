import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ittmfjkcindqeujbhzvq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0dG1mamtjaW5kcWV1amJoenZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0NDA5NDAsImV4cCI6MjA3NDAxNjk0MH0.fNYyQHvDBdOnrA_2y9-4u0u3SysSKvNP8toLapPPmyQ';

export const supabase = createClient(supabaseUrl, supabaseKey);
