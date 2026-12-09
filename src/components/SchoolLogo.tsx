import React from 'react';

interface SchoolLogoProps {
  customLogoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Placeholder Logo Sekolah untuk SD Negeri Pagebarang 01.
 * Untuk mengganti secara permanen sebelum publikasi:
 * Letakkan file logo (mis. `public/logo-sekolah.png`) dan ganti komponen ini dengan `<img src="/logo-sekolah.png" ... />`.
 */
export const SchoolLogo: React.FC<SchoolLogoProps> = ({ customLogoUrl, size = 'md' }) => {
  const sizeClass =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16' : 'h-12 w-12';

  if (customLogoUrl) {
    return (
      <img
        src={customLogoUrl}
        alt="Logo SD Negeri Pagebarang 01"
        referrerPolicy="no-referrer"
        className={`${sizeClass} rounded-xl object-contain border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-xl border border-dashed border-sky-400/80 bg-sky-50 flex items-center justify-center dark:border-sky-500/60 dark:bg-sky-950/50`}
      title="Placeholder Logo SD Negeri Pagebarang 01 (dapat diganti di menu Portofolio atau file src/components/SchoolLogo.tsx)"
    >
      <svg
        viewBox="0 0 48 48"
        className="h-3/4 w-3/4 text-sky-700 dark:text-sky-300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 4L40 10V23C40 33.2 33.1 41.3 24 44C14.9 41.3 8 33.2 8 23V10L24 4Z"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M16 19.5C16 18.67 16.67 18 17.5 18H23V31H17.5C16.67 31 16 30.33 16 29.5V19.5Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M32 19.5C32 18.67 31.33 18 30.5 18H25V31H30.5C31.33 31 32 30.33 32 29.5V19.5Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="24" cy="13" r="2.2" fill="currentColor" />
      </svg>
    </div>
  );
};
