export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-copy">
          Built by <span>Dancan Mbuvi</span> — {year}
        </div>
        <div className="footer-links">
          <a href="https://github.com/Dancanmutuku" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:mutukudancan6@gmail.com">Email</a>
          <a href="tel:+254726263888">Phone</a>
        </div>
      </div>
    </footer>
  )
}
