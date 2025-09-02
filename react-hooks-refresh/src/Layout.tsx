import { Outlet } from 'react-router-dom';
import App from './App';

export const Layout = () => {
    return (
        <div>
            <header>My App Header</header>
            <main>
                <App />
                <Outlet /> {/* Child routes will render here */}
            </main>
            <footer>My App Footer</footer>
        </div>
    );
}