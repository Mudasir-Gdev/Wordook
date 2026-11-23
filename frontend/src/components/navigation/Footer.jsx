import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h4>About Us</h4>
          <ul>
            <li><a href="/terms">Terms and Conditions</a></li>
            <li><a href="/about">About Wordook</a></li>
            <li><a href="/sell">Sell Used Books</a></li>
          </ul>
        </div>

        <div className="footer-col footer-newsletter">
          <h4>Contact Us</h4>
          <p>Stay Up to Date with new arrivals and discounts</p>
          {subscribed ? (
            <p className="subscribe-success">Thanks for subscribing!</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
}