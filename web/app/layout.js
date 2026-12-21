import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import CallButton from './components/CallButton';
import { site } from '../lib/site.mjs';

export const metadata = { title: 'BoardLink' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header name={site.name} links={site.links} />
        <div className="mx-auto max-w-5xl px-4">{children}</div>
        <Footer name={site.name} abn={site.abn} address={site.address} />
        <CallButton phone={site.phone} />
      </body>
    </html>
  );
}
