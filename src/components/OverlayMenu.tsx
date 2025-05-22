import React, { useEffect } from 'react';
import { portfolioContent } from '../data/portfolioContent';
import { FaTimes } from 'react-icons/fa'; // Using react-icons for a simple X

interface NavItem {
  label: string;
  href: string;
}

interface OverlayMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const OverlayMenu: React.FC<OverlayMenuProps> = ({ isOpen, onClose }) => {
  // Handle Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Optional: Focus first focusable element (e.g., the close button or first link)
      // For simplicity, this example doesn't implement full focus trapping yet.
      // const focusableElement = document.querySelector('.overlay-menu-close-button') as HTMLElement;
      // focusableElement?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Staggered animation for list items
  const listItems = portfolioContent.navItems.map((item: NavItem, index: number) => (
    <li
      key={item.label}
      style={{ transitionDelay: isOpen ? `${index * 0.07 + 0.1}s` : '0s' }} // Apply delay only when opening
      className="overlay-menu-list-item"
    >
      <a href={item.href} onClick={onClose}>
        {item.label}
      </a>
    </li>
  ));

  return (
    <div
      className={`overlay-menu ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-heading" // Ensure there's a corresponding element with id="menu-heading"
    >
      {/* Visually hidden heading for accessibility */}
      <h2 id="menu-heading" className="visually-hidden">
        Site Navigation
      </h2>
      <button
        className="overlay-menu-close-button"
        onClick={onClose}
        aria-label="Close navigation menu"
      >
        <FaTimes />
      </button>
      <nav>
        <ul>{listItems}</ul>
      </nav>
    </div>
  );
};

export default OverlayMenu;
