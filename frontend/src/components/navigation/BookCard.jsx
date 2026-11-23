import React, { useState } from 'react';

export default function BookCard({ book, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAdd = () => {
    onAddToCart(book, quantity);
    setQuantity(1);
  };

  return (
    <article className="book-card">
      <div className="book-cover-wrapper">
        {book.coverUrl ? (
          <img src={book.coverUrl} alt={book.title} className="book-cover" />
        ) : (
          <div className="book-cover-placeholder">{book.title}</div>
        )}
      </div>

      <div className="book-info">
        <div className="book-header-row">
          <h3 className="book-title" title={book.title}>
            {book.title}
          </h3>
          <span className={`condition-badge ${book.condition.toLowerCase()}`}>
            {book.condition}
          </span>
        </div>

        <p className="book-author">{book.author}</p>
        <p className="book-price">Rs. {book.price.toLocaleString()}</p>

        <div className="book-actions">
          <div className="qty-stepper">
            <button type="button" onClick={handleDecrement} aria-label="Decrease quantity">
              −
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={handleIncrement} aria-label="Increase quantity">
              +
            </button>
          </div>

          <button type="button" className="add-to-cart-btn" onClick={handleAdd}>
            Add To Cart
          </button>
        </div>
      </div>
    </article>
  );
}