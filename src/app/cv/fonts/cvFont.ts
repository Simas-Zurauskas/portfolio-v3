import localFont from 'next/font/local';

// Hanken Grotesk, the site's typeface, as static 400/500/600 instances of the variable font
// (google/fonts, OFL.txt). Each weight is one file covering Latin and Latin Extended. A variable
// font embeds in Chrome's PDFs as Type 3 glyphs, and fonts split by unicode-range switch files
// mid-word, which made PDF text extraction read "kūrimui" as "kū rimui".
export const cvFont = localFont({
  src: [
    { path: './hanken-grotesk-400.woff2', weight: '400', style: 'normal' },
    { path: './hanken-grotesk-500.woff2', weight: '500', style: 'normal' },
    { path: './hanken-grotesk-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'block',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
});
