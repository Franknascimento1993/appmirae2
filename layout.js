export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body style={{fontFamily:'system-ui',margin:0}}>
        <header style={{padding:16,borderBottom:'1px solid #eee',display:'flex',justifyContent:'space-between'}}>
          <strong>Mirae</strong>
          <nav style={{display:'flex',gap:12}}>
            <a href="/">Home</a>
            <a href="/feed">Feed</a>
          </nav>
        </header>
        <main style={{padding:16}}>{children}</main>
      </body>
    </html>
  );
}