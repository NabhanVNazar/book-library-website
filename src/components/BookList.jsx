import React from 'react';
import Book from './Book';

const BookList = ({ books, onRemove }) => {
  return (
    <div className="book-list">
      <h2>Book Library</h2>
      {books.length === 0 ? (
        <p>No books in the library yet.</p>
      ) : (
        books.map((book) => (
          <Book key={book.id} book={book} onRemove={onRemove} />
        ))
      )}
    </div>
  );
};

export default BookList;
