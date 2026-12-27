import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t py-10">
    <div className="container flex justify-between text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Bright Bakery. All rights reserved.</p>
      <nav className="flex gap-6">
        <Link to="/about">About us</Link>
        <a href="https://instagram.com/brightbakery" target="_blank" rel="noreferrer">
          Instagram
        </a>
      </nav>
    </div>
  </footer>
);

export default Footer;
