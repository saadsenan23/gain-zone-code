// src/components/layout/Layout.jsx
import { Navbar }             from './Navbar';
import { Footer }             from './Footer';
import { CartDrawer }         from '../cart/CartDrawer';
import { AnimatedBackground } from '../../animations/AnimatedBackground';

export function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-1 page-enter" id="main-content">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
