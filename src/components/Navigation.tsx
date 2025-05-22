import React, { useState, useEffect } from 'react';
import OverlayMenu from './OverlayMenu';
// Removed lucide-react imports as we'll use custom hamburger/X

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Body scroll prevention
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('body-no-scroll');
    } else {
      document.body.classList.remove('body-no-scroll');
    }
    // Cleanup function to remove class if component unmounts while menu is open
    return () => {
      document.body.classList.remove('body-no-scroll');
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="bg-transparent fixed top-0 left-0 right-0 z-50 flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo/Brand - kept from original structure for context */}
        <div className="flex-shrink-0 flex items-center">
          <a href="#home" onClick={() => isMenuOpen && setIsMenuOpen(false)}> 
            <span className="text-2xl font-bold text-text">RA</span>
          </a>
        </div>

        {/* Menu Trigger Button */}
        <button
          className={`menu-trigger ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="overlay-menu-container" // Link to the overlay menu
        >
          <span className="hamburger-line line-1"></span>
          <span className="hamburger-line line-2"></span>
          <span className="hamburger-line line-3"></span>
        </button>
      </header>
      <OverlayMenu isOpen={isMenuOpen} onClose={toggleMenu} />
    </>
  );
}