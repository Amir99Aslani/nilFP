'use client';

import { Toaster } from 'react-hot-toast';

// One toaster for the whole panel. It lives in the admin root layout, so a toast survives
// the move from the login page to the dashboard and back.
export default function AdminToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: { fontFamily: 'inherit', direction: 'rtl', fontSize: 14 },
      }}
    />
  );
}
