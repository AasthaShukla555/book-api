const express = require('express');
const app = express();


app.use(express.json());


let books = [];


app.post('/books', (req, res) => {
  const { bookNo, title, price } = req.body;

  if (!bookNo || !title || !price) {
    return res.status(400).json({ message: 'Please provide bookNo, title, and price' });
  }

  
  const newBook = { bookNo, title, price };

 
  books.push(newBook);

  res.status(201).json({ message: 'Book added successfully', book: newBook });
});


app.get('/books', (req, res) => {
  res.json(books);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
