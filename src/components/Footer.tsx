export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-600 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-mono text-xs text-neutral-600">
          &copy; {year} Milan Đumić
        </span>
        <span className="font-mono text-xs text-neutral-600">
          milandjumic.dev
        </span>
      </div>
    </footer>
  );
}
