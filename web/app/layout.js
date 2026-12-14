import './globals.css';

export const metadata = { title: 'BoardLink' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
