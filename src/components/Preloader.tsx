import { useEffect, useState, type ReactNode } from 'react';

type PreloaderProps = {
  children: ReactNode;
};

export function Preloader({ children }: PreloaderProps) {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') {
      return true;
    }

    return !window.sessionStorage.getItem('hariharan-preloader-shown');
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const enterTimer = window.setTimeout(() => setIsVisible(true), 40);

    if (!isLoading) {
      return () => window.clearTimeout(enterTimer);
    }

    const timeoutId = window.setTimeout(() => {
      window.sessionStorage.setItem('hariharan-preloader-shown', 'true');
      setIsLoading(false);
    }, 1900);

    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(timeoutId);
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <>
      <div
        className={`fixed inset-0 z-9999 flex items-center justify-center bg-white transition-all duration-700 ease-out ${
          isLoading ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isLoading}
      >
        <div
          className={`flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ease-out ${
            isVisible && isLoading ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-2 scale-[0.9] opacity-0'
          }`}
        >
          <div className="mb-6 flex items-center justify-center">
            <img
              src="/logo.png"
              alt="Hariharan N & Co"
              className="h-20 w-auto object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.05)] md:h-24"
              loading="eager"
            />
          </div>

          <div className="h-0.5 w-40 overflow-hidden rounded-full bg-[#f2e7c8] md:w-56">
            <div className="h-full w-[35%] rounded-full bg-[#c9a24a] animate-[preloader-bar_1.8s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>

      <div
        className={`min-h-screen transition-opacity duration-700 ease-out ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {children}
      </div>

      <style>{`
        @keyframes preloader-bar {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(320%);
          }
        }
      `}</style>
    </>
  );
}
