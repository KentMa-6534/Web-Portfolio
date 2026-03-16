import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Kent Ma Portfolio",
  description: "Software Engineer and Mobile App Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors flex flex-col">
            <Navbar />

            <main className="flex-1">{children}</main>

            <footer className="border-t border-gray-200 dark:border-gray-700">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
                  © {new Date().getFullYear()} Kent Ma. All rights reserved.
                </div>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}