const bcrypt = require('bcryptjs');
const { db } = require('../database/db');

const seedUsers = () => {
  const users = [
    {
      email: 'test@example.com',
      password: 'password123'
    },
    {
      email: 'demo@example.com',
      password: 'demo123'
    }
  ];

  users.forEach(user => {
    const hashedPassword = bcrypt.hashSync(user.password, 10);
    
    db.run(
      'INSERT OR IGNORE INTO users (email, password) VALUES (?, ?)',
      [user.email, hashedPassword],
      function(err) {
        if (err) {
          console.error('Error seeding user:', err);
        } else {
          console.log(`✓ User created/exists: ${user.email}`);
        }
      }
    );
  });
};

// Run seeder
if (require.main === module) {
  setTimeout(() => {
    seedUsers();
    setTimeout(() => {
      process.exit(0);
    }, 1000);
  }, 1000);
}

module.exports = { seedUsers };
