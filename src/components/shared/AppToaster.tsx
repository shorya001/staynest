import { Toaster } from 'react-hot-toast';

function AppToaster() {
  const toastOptions = {
    duration: 4000,
    style: {
      background: 'var(--background)',
      color: 'var(--foreground)',
      border: '1px solid var(--border)',
      padding: '12px 16px',
      fontSize: '14px',
      borderRadius: 'var(--radius)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    },

    success: {
      duration: 3000,
      iconTheme: {
        primary: 'hsl(var(--primary))',
        secondary: 'var(--background)',
      },
    },
    error: {
      duration: 4000,
      iconTheme: {
        primary: 'hsl(var(--destructive))',
        secondary: 'var(--background)',
      },
    },
  };

  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      gutter={8}
      toastOptions={toastOptions}
    />
  );
}

export default AppToaster;