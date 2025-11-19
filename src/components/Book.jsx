import React from 'react';

const Book = ({ book, onRemove }) => {
  return (
    <div className="book">
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <button onClick={() => onRemove(book.id)}>Remove</button>
    </div>
  );
};

export default Book;
