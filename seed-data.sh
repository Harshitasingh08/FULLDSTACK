#!/bin/zsh

# Seed script for CUlex dummy user (run after MongoDB + backend running)
export JWT_SECRET="a_64_char_super_secure_jwt_secret_key_for_dev_purposes_only_make_it_longer_if_needed_1234567890abcdef"

echo "Connecting to MongoDB culex_db..."

# Use mongo shell to insert dummy user (hashed password for 'password123')
mongo localhost:27017/culex_db --eval "
db.users.insertOne({
  _id: ObjectId(),
  firstName: 'Test',
  lastName: 'User',
  email: 'test@example.com',
  password: '\$2a\$10\$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // hashed 'password123'
  phoneNumber: '+1234567890',
  createdAt: new Date(),
  updatedAt: new Date(),
  active: true
});
print('Dummy user inserted: test@example.com / password123');
"

echo "Done. Login with test@example.com / password123 at http://localhost:5173/login"

