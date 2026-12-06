import { useEffect, useState } from 'react';

// Full-screen intro loader; fades out 1.4s after the page has fully loaded.
export default function Loader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let timer;
    const start = () => {
      timer = setTimeout(() => setHide(true), 1400);
    };
    if (document.readyState === 'complete') {
      start();
      return () => clearTimeout(timer);
    }
    window.addEventListener('load', start);
    return () => {
      window.removeEventListener('load', start);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div id="loader" className={hide ? 'hide' : ''}>
      <div className="loader-inner">
        <div className="loader-logo">Portfolio</div>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
