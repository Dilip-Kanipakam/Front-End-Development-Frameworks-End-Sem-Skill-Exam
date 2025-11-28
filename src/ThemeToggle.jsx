import React from 'react';
import { useTheme } from './ThemeContext.jsx';


export default function ThemeToggle() {
const { theme, toggleTheme } = useTheme();
return (
<button
onClick={toggleTheme}
className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl border focus:outline-none touch-manage"
aria-label="Toggle theme"
>
{theme === 'dark' ? 'Dark' : 'Light'}
</button>
);
}