import React from 'react'
const P = {
  plane: <path d="M3 13l7-1 5-8h2l-2 8 5 1 1-2h1.5l-.5 3.5.5 3.5H21l-1-2-5 1 2 8h-2l-5-8-7-1z" />,
  house: <><path d="M4 21V10l8-6 8 6v11" /><path d="M9 21v-6a3 3 0 0 1 6 0v6" /><path d="M2 21h20" /></>,
  lotus: <><path d="M12 20c-3-2-4-6-0-11 4 5 3 9 0 11z" /><path d="M12 20c-4 0-8-2-9-7 4 0 7 2 9 7z" /><path d="M12 20c4 0 8-2 9-7-4 0-7 2-9 7z" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  bowl: <><path d="M3 12h18a9 9 0 0 1-18 0z" /><path d="M9 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4" /></>,
  pulse: <><path d="M2 12h5l2-5 4 10 2-5h7" /></>,
  book: <><path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z" /><path d="M20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>,
}
export function Icon({ name }) {
  return <svg className="ic" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">{P[name]}</g></svg>
}
