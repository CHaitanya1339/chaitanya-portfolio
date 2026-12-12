'use client';
import { useEffect, useRef, useState } from 'react';
const commands = [['Home','#top'],['Experience','#experience'],['Projects','#projects'],['Skills','#skills'],['Credentials','#credentials'],['Resume PDF','https://drive.google.com/file/d/13L_iAJRNKUhpuBkrDpdpjp1_rex316gM/view?usp=sharing'],['LinkedIn','https://www.linkedin.com/in/chaitanya-allamsetti'],['GitHub','https://github.com/Chaitanya1339'],['Email','mailto:a65.chaitanya@gmail.com']];

export default function HeaderActions() {
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const matches = commands.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()));

  function open() {
    setQuery('');
    dialog.current?.showModal();
    search.current?.focus();
  }

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  return (
    <div className="actions">
      <button onClick={open} aria-label="Open command palette">⌘K</button>
      <dialog
        ref={dialog}
        aria-label="Command palette"
        onClick={event => { if (event.target === event.currentTarget) close(); }}
        onKeyDown={event => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          const links = Array.from(event.currentTarget.querySelectorAll('a'));
          const index = links.findIndex(link => link === event.target);
          const next = index + (event.key === 'ArrowDown' ? 1 : -1);
          (links[next] ?? search.current)?.focus();
        }}
      >
        <div className="palette">
          <div className="palette-head">
            <input
              ref={search}
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search commands…"
              aria-label="Search commands"
              onKeyDown={event => {
                if (event.key === 'Enter' && matches[0]) {
                  close();
                  window.location.href = matches[0][1];
                }
              }}
            />
            <button onClick={close}>esc</button>
          </div>
          {matches.map(([name, url]) => (
            <a key={url} href={url} onClick={close}>{name}<span>↗</span></a>
          ))}
          {!matches.length && <p>No matching commands.</p>}
        </div>
      </dialog>
    </div>
  );
}
