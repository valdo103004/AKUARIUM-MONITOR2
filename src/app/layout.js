import "./globals.css";

export const metadata = {
  title: "Aquarium Monitor",
  description: "Smart Aquarium Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}