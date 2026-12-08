import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { Provider } from './components/ui/provider.tsx';
import { AudioProvider } from './components/custom/AudioContext.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider>
            <AudioProvider>
                <App />
            </AudioProvider>
        </Provider>
    </StrictMode>,
);
