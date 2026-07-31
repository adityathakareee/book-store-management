import mongoose from 'mongoose';
import Book from '../models/Book.js';
import connectDB from '../config/db.js';

// Book Seed Data with realistic Indian Rupee (₹) pricing
const sampleBooks = [
  {
    title: 'The Midnight Library',
    author: 'Matt Haig',
    genre: 'Fiction',
    price: 399.00,
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.',
    rating: 4.6,
    publishedYear: 2020
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Sci-Fi',
    price: 499.00,
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange.',
    rating: 4.8,
    publishedYear: 1965
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    price: 349.00,
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving—every day. James Clear, one of the world\'s leading experts on habit formation, reveals practical strategies to form good habits and break bad ones.',
    rating: 4.9,
    publishedYear: 2018
  },
  {
    title: 'Educated',
    author: 'Tara Westover',
    genre: 'Biography',
    price: 399.00,
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80',
    description: 'An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University.',
    rating: 4.7,
    publishedYear: 2018
  },
  {
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    genre: 'Mystery',
    price: 299.00,
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    description: 'The Silent Patient is a shocking psychological thriller of a woman’s act of violence against her husband—and of the therapist obsessed with uncovering her motive.',
    rating: 4.4,
    publishedYear: 2019
  },
  {
    title: 'A Game of Thrones',
    author: 'George R.R. Martin',
    genre: 'Fantasy',
    price: 699.00,
    imageUrl: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=600&q=80',
    description: 'Here the cold is returning, and in the frozen wastes to the north of Winterfell, sinister forces are massing beyond the kingdom’s protective Wall. In the south, the King’s Powers are failing, and the conspirators are preparing to strike.',
    rating: 4.8,
    publishedYear: 1996
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    price: 299.00,
    imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=600&q=80',
    description: 'Compassionate, dramatic, and deeply moving, "To Kill a Mockingbird" takes readers to the roots of human behavior - to innocence and experience, kindness and cruelty, love and hatred, humor and pathos.',
    rating: 4.9,
    publishedYear: 1960
  },
  {
    title: 'Brave New World',
    author: 'Aldous Huxley',
    genre: 'Sci-Fi',
    price: 329.00,
    imageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80',
    description: 'Huxley\'s vision of a utopian future where humans are genetically bred, socially indoctrinated, and pharmaceutically anesthetized to passively uphold an authoritarian ruling order.',
    rating: 4.5,
    publishedYear: 1932
  }
];

const seedDatabase = async () => {
  // Connect to DB
  await connectDB();

  try {
    // Clear books
    await Book.deleteMany();
    console.log('Existing books cleared.');

    // Seed books
    await Book.insertMany(sampleBooks);
    console.log('Sample books successfully seeded with Rupee pricing!');

    // Close connection
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
