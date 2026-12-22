import React from 'react';
import { createRoot } from 'react-dom/client';
import Landing from './Landing';
import './styles.css';
import './refine-type.css';
import './refine-layout.css';
import './refine-interaction.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><Landing/></React.StrictMode>);
