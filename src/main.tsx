import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { LandingPage } from './sections/LandingPage';

createRoot(document.getElementById('root')!).render(<LandingPage />);
