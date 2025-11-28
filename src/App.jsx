import React from 'react';
import { ThemeProvider } from './ThemeContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import './index.css';


function Shell() {
return (
<div className="min-h-screen transition-colors duration-300 bg-bg text-fg">
<header className="site-header">
<div className="container header-inner">
<h1 className="site-title">College Portal</h1>


<nav className="nav-actions">
{}
<ThemeToggle />
</nav>
</div>
</header>


<main className="container main-grid">
<section className="card card-announce">
<h2 className="card-title">Announcements</h2>
<p className="card-text">Welcome to the college portal. Important updates will appear here.</p>
</section>


<div className="grid-columns">
<aside className="card card-profile">
<h3 className="card-title">Student Profile</h3>
<p className="card-text">Name: K.Dilip sai nath</p>
<p className="card-text">Program: B.Tech - Computer Science</p>
</aside>


<section className="card card-links">
<h3 className="card-title">Quick Links</h3>
<ul className="links-list">
<li>Grades</li>
<li>Timetable</li>
<li>Library</li>
<li>Helpdesk</li>
</ul>
</section>
</div>


<section className="card card-footer">
<h3 className="card-title">Campus Resources</h3>
<p className="card-text">Access campus Wi-Fi, LMS and student services from here.</p>
</section>
</main>
</div>
);
}


export default function App() {
return (
<ThemeProvider>
<Shell />
</ThemeProvider>
);
}