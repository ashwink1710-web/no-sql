const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/db');
const Book = require('../models/Book');
const User = require('../models/User');
const bcrypt = require('bcrypt');

async function seed() {
  await connectDB();
  console.log('Clearing existing data...');
  await Book.deleteMany({});
  await User.deleteMany({});

  console.log('Creating sample books...');
  const books = [
    { 
      title: 'Pride and Prejudice', 
      authors: ['Jane Austen'], 
      isbn: '978-0141439518',
      genres: ['Classic','Romance'],
      description: 'A romantic novel set in Georgian England.',
      copiesTotal: 3, 
      copiesAvailable: 3 
    },
    { 
      title: '1984', 
      authors: ['George Orwell'], 
      isbn: '978-0451524935',
      genres: ['Dystopia','Political Fiction'],
      description: 'A dystopian novel about totalitarianism.',
      copiesTotal: 2, 
      copiesAvailable: 2 
    },
    { 
      title: 'Foundation', 
      authors: ['Isaac Asimov'], 
      isbn: '978-0553293357',
      genres: ['Science Fiction'],
      description: 'A science fiction epic spanning millennia.',
      copiesTotal: 4, 
      copiesAvailable: 4 
    },
    {
      title: 'To Kill a Mockingbird',
      authors: ['Harper Lee'],
      isbn: '978-0061120084',
      genres: ['Classic','Drama','Fiction'],
      description: 'A gripping tale of racial injustice and childhood innocence in the American South.',
      copiesTotal: 5,
      copiesAvailable: 5
    },
    {
      title: 'The Great Gatsby',
      authors: ['F. Scott Fitzgerald'],
      isbn: '978-0743273565',
      genres: ['Classic','Romance','Jazz Age'],
      description: 'A masterpiece of American literature exploring themes of wealth and the American Dream.',
      copiesTotal: 3,
      copiesAvailable: 3
    },
    {
      title: 'Brave New World',
      authors: ['Aldous Huxley'],
      isbn: '978-0060085239',
      genres: ['Science Fiction','Dystopia'],
      description: 'A futuristic society engineered for happiness, but at what cost?',
      copiesTotal: 4,
      copiesAvailable: 4
    },
    {
      title: 'The Catcher in the Rye',
      authors: ['J.D. Salinger'],
      isbn: '978-0316769174',
      genres: ['Classic','Fiction','Coming of Age'],
      description: 'The story of a teenage boy\'s journey through New York City.',
      copiesTotal: 2,
      copiesAvailable: 2
    },
    {
      title: 'Dune',
      authors: ['Frank Herbert'],
      isbn: '978-0441172719',
      genres: ['Science Fiction','Epic','Fantasy'],
      description: 'An epic science fiction novel set on the desert planet of Arrakis.',
      copiesTotal: 3,
      copiesAvailable: 3
    },
    {
      title: 'The Lord of the Rings: The Fellowship of the Ring',
      authors: ['J.R.R. Tolkien'],
      isbn: '978-0544003415',
      genres: ['Fantasy','Adventure','Epic'],
      description: 'The beginning of an epic fantasy quest to destroy an all-powerful ring.',
      copiesTotal: 4,
      copiesAvailable: 4
    }
  ];
  await Book.insertMany(books);

  console.log('Creating sample users...');
  const adminPass = await bcrypt.hash('adminpass', 10);
  const userPass = await bcrypt.hash('userpass', 10);
  const admin = new User({ 
    name: 'Admin User', 
    email: 'admin@example.com', 
    passwordHash: adminPass, 
    role: 'admin',
    userBalance: 1000,
    adminBalance: 0
  });
  const user = new User({ 
    name: 'John Doe', 
    email: 'user@example.com', 
    passwordHash: userPass, 
    role: 'user',
    userBalance: 1000,
    adminBalance: 0
  });
  await admin.save();
  await user.save();

  console.log('\n✅ Seed complete!');
  console.log('\nAdmin user:');
  console.log('  Email: admin@example.com');
  console.log('  Password: adminpass');
  console.log('  Starting Balance: ₹1000');
  console.log('\nRegular user:');
  console.log('  Email: user@example.com');
  console.log('  Password: userpass');
  console.log('  Starting Balance: ₹1000');
  console.log('\n💰 Each user has ₹1000 to borrow books (₹199 per book)');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
