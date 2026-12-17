import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { router } from './router';
import { ThemeProvider } from './context/ThemeContext';

const queryClient = new QueryClient();

// Hydrate auth token from URL synchronously before initial render
if (typeof window !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const urlToken = params.get('token');
  if (urlToken) {
    let tokens = [];
    try {
      tokens = JSON.parse(localStorage.getItem('bnx_auth_tokens') || '[]');
    } catch {
      tokens = [];
    }
    if (!tokens.includes(urlToken)) {
      tokens.push(urlToken);
    }
    localStorage.setItem('bnx_auth_tokens', JSON.stringify(tokens));
    localStorage.setItem('bnx_auth_token', urlToken);
    localStorage.setItem('bnx_active_token_index', String(tokens.indexOf(urlToken)));
    params.delete('token');
    const newSearch = params.toString();
    const newUrl = window.location.pathname + (newSearch ? `?${newSearch}` : '') + window.location.hash;
    window.history.replaceState({}, document.title, newUrl);
  }
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
