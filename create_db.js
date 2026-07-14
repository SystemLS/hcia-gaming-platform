const { Client } = require('pg');
const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: '',
  port: 5432,
});

async function createDb() {
  await client.connect();
  try {
    await client.query('CREATE DATABASE hcia_gaming');
    console.log('Database hcia_gaming created successfully');
  } catch (err) {
    if (err.code === '42P04') {
      console.log('Database already exists');
    } else {
      console.error('Error creating database', err);
    }
  }
  await client.end();
}
createDb();
