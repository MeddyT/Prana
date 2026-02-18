import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'; // Importing the main CSS file
import App from './App.tsx';
import { Auth0Provider } from '@auth0/auth0-react';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Auth0Provider
  domain="dev-1nk131mrmkwmg646.us.auth0.com"
  clientId="I43lilay1hLZLoC3gZUq7Fitg8tC7TKX"
  authorizationParams={{
    redirect_uri: window.location.origin,
    audience: "https://prana-api"
  }}
>
      <App />
    </Auth0Provider>
  </StrictMode>
);