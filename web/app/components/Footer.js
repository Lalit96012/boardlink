export default function Footer({ name, abn, address }) {
  return (
    <footer className="mt-16 bg-ink px-4 py-10 pb-24 text-sm text-white/90 md:pb-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 md:flex-row md:justify-between">
        <p className="text-lg font-bold text-white">{name}</p>
        <div className="md:text-right">
          <p>{address}</p>
          <p>ABN {abn}</p>
          <p className="mt-2 text-white/60">© {new Date().getFullYear()} {name}</p>
        </div>
      </div>
    </footer>
  );
}
