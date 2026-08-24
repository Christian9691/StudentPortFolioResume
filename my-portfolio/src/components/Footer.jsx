export default function Footer() {
    return (
      <footer className="footer">
        <span className="footer__mono">@FABRIGA PORTFOLIO</span>
        <span>&copy; {new Date().getFullYear()} Fabriga. Built with React Router.</span>
      </footer>
    );
  }