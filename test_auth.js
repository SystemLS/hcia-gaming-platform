const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://suulhgznwqkgkwvgokqj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN1dWxoZ3pud3FrZ2t3dmdva3FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1MjUzMjksImV4cCI6MjA5OTEwMTMyOX0.O37rW5mGK9fo8HCUiskGj5XdknY0jivaYMq-TeKD4jc';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testAuth() {
  const email = 'leonildo.caculo@gmail.com';
  const password = 'LilStrong24@';

  console.log('Attempting login...');
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Login Failed:', error.message);
    if (error.message.includes('Invalid login credentials')) {
      console.log('Attempting to register since credentials are invalid...');
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: 'Leonildo Caculo',
            role: 'teacher'
          }
        }
      });
      if (signUpError) {
        console.error('SignUp Failed:', signUpError.message);
      } else {
        console.log('SignUp Success:', signUpData.user?.id);
        console.log('Please check your email to confirm the account, or if email confirmation is disabled, you can now login.');
      }
    }
  } else {
    console.log('Login Success! User ID:', data.user.id);
  }
}

testAuth();
