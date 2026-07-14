const { Client } = require('pg');

const passwords = ['', 'postgres', 'admin', 'root', '1234', '123456', 'password'];
const username = 'postgres';

async function testPasswords() {
  for (const password of passwords) {
    const client = new Client({
      user: username,
      host: 'localhost',
      database: 'postgres',
      password: password,
      port: 5432,
    });
    
    try {
      await client.connect();
      console.log(`[SUCCESS] Connected with password: "${password}"`);
      await client.end();
      return;
    } catch (err) {
      console.log(`[FAILED] Password: "${password}" - Error: ${err.message}`);
    }
  }
  console.log('Could not find the password.');
}

testPasswords();
