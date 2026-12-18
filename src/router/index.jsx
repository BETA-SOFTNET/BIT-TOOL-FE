import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Calculator from '../pages/Calculator';
import Calendar from '../pages/Calendar';
import Settings from '../pages/Settings';
import Contacts from '../pages/Contacts';
import Notes from '../pages/Notes';
// import Translator from '../pages/Translator';
// import Lens from '../pages/Lens';
// import News from '../pages/News';
import Keyboard from '../pages/Keyboard';
import AuthCallback from '../pages/AuthCallback';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsAndConditions from '../pages/TermsAndConditions';
import HelpSupport from '../pages/HelpSupport';
import Admin from '../pages/Admin';
// import PrivateRoute from './PrivateRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/calculator', element: <Calculator /> },
      { path: '/calendar', element: <Calendar /> },
      { path: '/contacts', element: <Contacts /> },
      { path: '/notes', element: <Notes /> },
      // { path: '/lens', element: <Lens /> },
      // { path: '/news', element: <News /> },
      { path: '/keyboard', element: <Keyboard /> },
      { path: '/settings', element: <Settings /> },
      { path: '/auth', element: <AuthCallback /> },
      { path: '/privacy-policy', element: <PrivacyPolicy /> },
      { path: '/terms-and-conditions', element: <TermsAndConditions /> },
      { path: '/help-support', element: <HelpSupport /> },
      { path: '/admin', element: <Admin /> },
    ],
  },
]);
