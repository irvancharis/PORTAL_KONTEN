import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
        } else {
          entry.target.classList.remove('is-in-view');
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
  );
  const observeAll = () => {
    document.querySelectorAll('.glass-panel, .split-card, .admin-campaign-card, .creator-card').forEach((el) => {
      if (!el.classList.contains('scroll-reveal-item')) {
        el.classList.add('scroll-reveal-item');
        observer.observe(el);
      }
    });
  };
  window.addEventListener('DOMContentLoaded', observeAll);
  const mo = new MutationObserver(observeAll);
  mo.observe(document.body, { childList: true, subtree: true });
}
