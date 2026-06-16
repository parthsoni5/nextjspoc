import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "@/components/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="container mt-4">
          {children}
        </main>

        <footer>Copyright 2026</footer>
      </body>
    </html>
  );
}