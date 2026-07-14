const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://suulhgznwqkgkwvgokqj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN1dWxoZ3pud3FrZ2t3dmdva3FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1MjUzMjksImV4cCI6MjA5OTEwMTMyOX0.O37rW5mGK9fo8HCUiskGj5XdknY0jivaYMq-TeKD4jc';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkProfiles() {
  const { data, error } = await supabase.from('profiles').select('*');
  console.log('Profiles data:', data);
  console.log('Error:', error);
}

checkProfiles();
