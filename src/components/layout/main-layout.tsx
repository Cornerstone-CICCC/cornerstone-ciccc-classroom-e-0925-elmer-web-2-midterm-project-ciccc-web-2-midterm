import React from "react";
import { Link } from "react-router-dom";

import { SearchBar } from "@/components/search-bar";
import { ThemeToggle } from "@/components/theme-toggle";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col duration-300">
      <header className="sticky top-0 z-50 bg-gray-800 text-white shadow-md backdrop-blur-md duration-300">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-3 md:flex-row">
          <div className="flex w-full justify-center md:w-auto">
            <Link to="/" className="text-2xl font-bold text-sky-400">
              MidtermPJ
            </Link>
          </div>

          <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row md:gap-8">
            <nav className="flex gap-4 md:gap-6">
              <Link to="/" className="font-medium hover:text-sky-400">
                Home
              </Link>
              <Link to="/about" className="font-medium hover:text-sky-400">
                About
              </Link>
            </nav>

            <div className="flex w-full items-center gap-4 md:w-auto">
              <div className="flex-1 md:w-80">
                <SearchBar />
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto flex-1 p-4">{children}</main>

      <footer className="bg-gray-800 p-4 text-center text-white">
        <p>&copy; 2025 MidtermPJ. All rights reserved.</p>
      </footer>
    </div>
  );
};
