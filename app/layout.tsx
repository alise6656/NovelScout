import "./globals.css";//applys the css

export const metadata = {
  title: "Novel Scout",//title in browser tab
};
//component RootLayout that wraps every page 
export default function RootLayout({
  children,
}: {
  //reprsent all page content in the layout 
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <h1>Novel Scout</h1>
        </header>

        <main className="main">{children}</main>
      </body>
    </html>
  );
}
