import '../styles/globals.css';

export const metadata = {
  title: 'H2O Heroes – Wichita KS Water Filtration',
  description:
    'H2O Heroes Wichita KS — Free in-home water testing, same-day service, system installation, repair & custom sales. Your neighborhood water defense team.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:ital,wght@0,400;0,700;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
