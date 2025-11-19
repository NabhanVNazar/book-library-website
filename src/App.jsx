import { useState } from 'react'
import BookList from './components/BookList'
import AddBook from './components/AddBook'
import './App.css'

function App() {
  const [books, setBooks] = useState([]);

  const addBook = (newBook) => {
    setBooks([...books, { ...newBook, id: Date.now() }]);
  };

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  return (
    <div className="app">
      <h1>Book Library Website</h1>
      <AddBook onAdd={addBook} />
      <BookList books={books} onRemove={removeBook} />
    </div>
  )
}

export default App
