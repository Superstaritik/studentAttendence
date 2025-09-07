import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';

import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';

dotenv.config();

const run = async () => {
  await connectDB();
  await Teacher.deleteMany({});
  await Student.deleteMany({});

  const t = new Teacher({ name: 'Demo Teacher', email: 'demo@school.com' });
  await t.setPassword('password123');
  await t.save();

  const classes = ['Class A', 'Class B'];
  let roll = 1;
  for (const cls of classes) {
    for (let i = 1; i <= 12; i++) {
      await Student.create({
        name: `Student ${roll}`,
        rollNumber: String(roll).padStart(2, '0'),
        className: cls,
        teacher: t._id
      });
      roll++;
    }
  }

  console.log('Seed complete. Demo teacher: demo@school.com / password123');
  await mongoose.disconnect();
};

run().catch(e => {
  console.error(e);
  process.exit(1);
});
