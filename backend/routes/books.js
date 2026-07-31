import express from 'express';
import Book from '../models/Book.js';

const router = express.Router();

// @desc    Get all books or search/filter
// @route   GET /api/books
router.get('/', async (req, res) => {
  try {
    const { search, genre, sort } = req.query;
    let query = {};

    // Search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Genre filter
    if (genre && genre !== 'All') {
      query.genre = genre;
    }

    let apiQuery = Book.find(query);

    // Sorting
    if (sort) {
      if (sort === 'price_asc') {
        apiQuery = apiQuery.sort({ price: 1 });
      } else if (sort === 'price_desc') {
        apiQuery = apiQuery.sort({ price: -1 });
      } else if (sort === 'rating') {
        apiQuery = apiQuery.sort({ rating: -1 });
      } else {
        apiQuery = apiQuery.sort({ createdAt: -1 });
      }
    } else {
      apiQuery = apiQuery.sort({ createdAt: -1 });
    }

    const books = await apiQuery;
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get book by ID
// @route   GET /api/books/:id
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
