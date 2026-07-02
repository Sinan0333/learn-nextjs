export const metadata = {
  title: "Root Layout Title",
  description: "Root Layout Description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <head>
        <title>Next.js App</title>
      </head>
      <body>
        <header style={{ backgroundColor: "aqua", padding: "1rem" }}>
          Main Header
        </header>
        {children}
        <footer style={{ backgroundColor: "ButtonFace", padding: "1rem" }}>
          Main Footer
        </footer>
      </body>
    </html>
  );
}
