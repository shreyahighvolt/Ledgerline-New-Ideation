import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from '../ui/Logo';
import { navLinks, productNav, externalLinks, tourPath, partnershipPath, productsPath } from '../../data/navigation';
import { scrollToSection } from '../../utils/scroll';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const productMenuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setProductOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!productOpen) return undefined;
    const onPointerDown = (event) => {
      if (!productMenuRef.current?.contains(event.target)) setProductOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setProductOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [productOpen]);

  useEffect(() => {
    if (!isHome) return;
    const hash = location.hash?.replace('#', '');
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToSection(hash), 80);
    return () => window.clearTimeout(timer);
  }, [isHome, location.hash]);

  const goHome = () => {
    if (isHome) {
      scrollToSection('hero');
      setMenuOpen(false);
      return;
    }
    navigate('/');
    setMenuOpen(false);
  };

  const onPartnership = location.pathname === partnershipPath;

  const goToSection = (id) => {
    setMenuOpen(false);
    setProductOpen(false);
    if (isHome) {
      scrollToSection(id);
      return;
    }
    navigate(`/#${id}`);
  };

  const goToProduct = (slug) => {
    setMenuOpen(false);
    setProductOpen(false);
    const anchor =
      {
        'invoice-to-pay': 'invoice-to-pay',
        'invoice-to-cash': 'invoice-to-cash',
        'team-expenses': 'team-expenses',
        'document-approval': 'controls',
        'bank-to-books': 'bank-to-books',
      }[slug] || 'product';
    navigate({ pathname: '/', hash: anchor });
    if (isHome) window.setTimeout(() => scrollToSection(anchor), 80);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-white ${scrolled ? 'border-b border-black/10' : ''}`}>
      <nav className="mx-auto flex h-16 w-full max-w-[1360px] items-center gap-4 px-5 sm:px-6">
        <button
          type="button"
          onClick={goHome}
          className="inline-flex min-w-0 shrink items-center gap-2"
          aria-label="Quantum Ledger Line home"
        >
          <Logo className="h-7 w-auto shrink-0" />
          <span className="brand-wordmark max-sm:hidden">Quantum Ledger Line</span>
        </button>

        <div className="hidden min-w-0 items-center gap-4 xl:flex">
          {navLinks.map((link, i) =>
            link.menu === 'products' ? (
              <div key={`${link.label}-${i}`} className="relative" ref={productMenuRef}>
                <button
                  type="button"
                  aria-expanded={productOpen}
                  aria-haspopup="menu"
                  onClick={() => setProductOpen((open) => !open)}
                  className="inline-flex items-center gap-1 whitespace-nowrap text-[15px] font-medium text-[#1c1c1c] transition-colors hover:text-black"
                >
                  {link.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${productOpen ? 'rotate-180' : ''}`} />
                </button>
                {productOpen ? (
                  <div
                    role="menu"
                    className="absolute left-0 top-full z-50 mt-3 min-w-[220px] rounded-xl border border-black/10 bg-white py-1.5 shadow-lg"
                  >
                    {productNav.map((product) => (
                      <button
                        key={product.slug}
                        type="button"
                        role="menuitem"
                        onClick={() => goToProduct(product.slug)}
                        className="block w-full px-4 py-2.5 text-left text-sm text-[#3a3a3a] hover:bg-black/[0.04] hover:text-black"
                      >
                        {product.label}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : link.href ? (
              <a
                key={`${link.label}-${i}`}
                href={link.href}
                className={`whitespace-nowrap text-[15px] font-medium transition-colors hover:text-black ${
                  location.pathname === link.href ? 'text-black' : 'text-[#1c1c1c]'
                }`}
              >
                {link.label}
              </a>
            ) : link.path ? (
              <Link
                key={`${link.label}-${i}`}
                to={link.path}
                className={`whitespace-nowrap text-[15px] font-medium transition-colors hover:text-black ${
                  location.pathname === link.path ? 'text-black' : 'text-[#1c1c1c]'
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={`${link.label}-${i}`}
                type="button"
                onClick={() => goToSection(link.id)}
                className="whitespace-nowrap text-[15px] font-medium text-[#1c1c1c] transition-colors hover:text-black"
              >
                {link.label}
              </button>
            )
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={externalLinks.signin}
            className="hidden rounded-full border border-[#e7e7e7] bg-white px-3.5 py-2 text-sm font-medium text-[#1c1c1c] sm:inline-flex"
          >
            Sign in
          </a>
          <Link
            to={tourPath}
            className="tour-cta hidden rounded-full px-3.5 py-2 text-sm font-medium lg:inline-flex"
          >
            Take a tour
          </Link>
          <span className="partner-cta-wrap hidden lg:inline-flex">
            <a
              href={partnershipPath}
              className={`partner-cta${onPartnership ? ' is-active' : ''}`}
              aria-current={onPartnership ? 'page' : undefined}
            >
              <span>Join Partnership</span>
            </a>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e7e7] text-[#1c1c1c] xl:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-background xl:hidden">
          <div className="flex h-14 items-center justify-between px-6 sm:h-[3.75rem]">
            <button
              type="button"
              onClick={goHome}
              className="inline-flex min-w-0 items-center gap-2"
              aria-label="Quantum Ledger Line home"
            >
              <Logo className="h-7 w-auto shrink-0 sm:h-8" />
              <span className="brand-wordmark">Quantum Ledger Line</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover-elevate"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 pb-8 pt-4">
            {navLinks.map((link, i) =>
              link.menu === 'products' ? (
                <Link
                  key={`mobile-${link.label}-${i}`}
                  to={productsPath}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-4 text-left text-lg font-medium text-foreground hover-elevate"
                >
                  {link.label}
                </Link>
              ) : link.href ? (
                <a
                  key={`mobile-${link.label}-${i}`}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-4 text-left text-lg font-medium text-foreground hover-elevate"
                >
                  {link.label}
                </a>
              ) : link.path ? (
                <Link
                  key={`mobile-${link.label}-${i}`}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-4 text-left text-lg font-medium text-foreground hover-elevate"
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={`mobile-${link.label}-${i}`}
                  type="button"
                  onClick={() => goToSection(link.id)}
                  className="rounded-xl px-4 py-4 text-left text-lg font-medium text-foreground hover-elevate"
                >
                  {link.label}
                </button>
              )
            )}
            <a
              href={externalLinks.signin}
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-full border border-[#e7e7e7] px-4 py-3.5 text-center text-base font-medium text-[#1c1c1c]"
            >
              Sign in
            </a>
            <Link
              to={tourPath}
              onClick={() => setMenuOpen(false)}
              className="tour-cta mt-2 rounded-full border px-4 py-3.5 text-center text-base"
            >
              Take a tour
            </Link>
            <span className="partner-cta-wrap partner-cta-wrap--block mt-3">
              <a
                href={partnershipPath}
                onClick={() => setMenuOpen(false)}
                className={`partner-cta partner-cta--block${onPartnership ? ' is-active' : ''}`}
                aria-current={onPartnership ? 'page' : undefined}
              >
                <span>Join Partnership</span>
              </a>
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
