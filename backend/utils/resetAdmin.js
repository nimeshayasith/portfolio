require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');

const reset = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('❌ ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
    process.exit(1);
  }

  let user = await User.findOne({ email });

  if (user) {
    user.password = password;
    await user.save(); // triggers bcrypt pre-save hook
    console.log(`✅ Password reset for: ${email}`);
  } else {
    await User.create({ email, password });
    console.log(`✅ Admin user created: ${email}`);
  }

  process.exit(0);
};

reset().catch(err => {
  console.error(err);
  process.exit(1);
});
