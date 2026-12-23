export const container = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10';

// Resolve a file from public/ so it loads from the site root or a sub-folder.
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60';

export const btnPrimary = `${btnBase} bg-fresh-500 text-forest-950 shadow-[0_12px_30px_-14px_rgba(104,184,48,0.9)] hover:-translate-y-0.5 hover:bg-fresh-400`;

export const btnDark = `${btnBase} bg-forest-900 text-white shadow-[0_12px_30px_-16px_rgba(10,32,24,0.8)] hover:-translate-y-0.5 hover:bg-forest-800`;

export const btnGhostLight = `${btnBase} border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/20`;

export const labelClass = 'mb-1.5 block text-sm font-semibold text-forest-950';

export const inputClass = (invalid?: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-base text-forest-950 placeholder:text-forest-900/35 transition focus:outline-none focus:ring-4 ${
    invalid
      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
      : 'border-forest-900/15 hover:border-forest-900/25 focus:border-fresh-500 focus:ring-fresh-500/20'
  }`;

export const errorClass = 'mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-600';
