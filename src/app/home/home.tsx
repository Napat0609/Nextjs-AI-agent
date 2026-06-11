const stats = [
  { label: "Active deals", value: "128" },
  { label: "Pending reviews", value: "24" },
  { label: "Counterparties", value: "57" },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <header className="border-b border-black/[.08] dark:border-white/[.145]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <span className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
            CLO Portal
          </span>
          <nav className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <a href="/home" className="text-black dark:text-zinc-50">
              Home
            </a>
            <a href="/login" className="hover:text-black dark:hover:text-zinc-50">
              Sign in
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Welcome back
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Manage deals, review counterparties, and keep the back office moving
            from a single place.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-zinc-950"
            >
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-semibold text-black dark:text-zinc-50">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
