'use client';
import { useEffect, useState } from 'react';
import { describeHealth } from '../lib/health.mjs';
import Button from './components/Button';
import Input from './components/Input';
import Modal from './components/Modal';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function Home() {
  const [message, setMessage] = useState('Checking the API…');
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetch(`${API}/health`)
      .then((r) => r.json())
      .catch(() => null)
      .then((body) => setMessage(describeHealth(body)));
  }, []);

  return (
    <main className="py-12">
      <h1 className="text-4xl font-semibold">BoardLink</h1>
      <p role="status" className="mt-4">{message}</p>

      <section className="mt-10 max-w-md space-y-4">
        <h2 className="text-xl font-semibold">Shared components</h2>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={email && !email.includes('@') ? 'Enter an email address that includes @.' : undefined}
        />
        <div className="flex gap-3">
          <Button onClick={() => setOpen(true)}>Open modal</Button>
          <Button variant="secondary" href="/contact">Contact us</Button>
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Example modal">
        <p>Press Escape, click outside, or use the close button.</p>
        <Button className="mt-4" onClick={() => setOpen(false)}>Got it</Button>
      </Modal>
    </main>
  );
}
