import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          © {year} Nandhakishore L
        </p>
        <p className="footer__text footer__text--muted">
          Designed & Built with <span className="text-emerald">React</span>
        </p>
      </div>
    </footer>
  );
}
