import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './showroom.css';
import './header-controls.css';
import './f1-car-model.css';
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
