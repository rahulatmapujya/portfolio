import { useEffect } from 'react';
import { portfolioContent } from '../data/portfolioContent';

export function useSetTheme() {
  useEffect(() => {
    Object.values(portfolioContent.colors).forEach((value) => {
      document.documentElement.style.setProperty(value.name, value.value);
    });
  }, []);
}