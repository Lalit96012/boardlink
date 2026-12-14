'use client';
import { useEffect, useState } from 'react';
import { describeHealth } from '../lib/health.mjs';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function Home() {
  const [message, setMessage] = useState('Checking the API…');
  useEffect(() => {
    fetch(`${API}/health`)
      .then((r) => r.json())
      .catch(() => null)
      .then((body) => setMessage(describeHealth(body)));
  }, []);
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-4xl font-semibold">BoardLink</h1>
      <p role="status" className="mt-4">{message}</p>
    </main>
  );
}
