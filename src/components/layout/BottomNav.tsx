import { useLocation, Link } from 'react-router-dom';
import { HiDotsHorizontal } from 'react-icons/hi';
import { MOBILE_BOTTOM_TABS } from '../../config/navConfig.jsx';

export default function BottomNav({ onMenuClick }) {
  const location = useLocation();
  const isMainTabActive = MOBILE_BOTTOM_TABS.some(tab => location.pathname === tab.path);

  return (
    <nav 
      className="w-full grid grid-cols-4 items-center justify-items-center bg-card border-t border-border select-none"
      style={{
        paddingBottom: 'calc(var(--sab, 0px) + 0.25rem)', 
        paddingTop: '0.4rem'
      }}
    >
      {/* 1. CORE MINI TABS */}
      {MOBILE_BOTTOM_TABS.map((item) => {
        const isActive = location.pathname === item.path;
        
        return (
          <Link 
            to={item.path} 
            key={item.path}
            className="w-full flex flex-col items-center justify-center no-underline min-w-0"
          >
            <div className="flex flex-col items-center justify-center w-full min-w-0 h-auto">
              
              <div 
                className={`
                  flex items-center justify-center p-1 rounded-md transition-all duration-150
                  active:scale-90 transform-gpu shrink-0 relative
                  ${isActive ? 'text-primary' : 'text-muted-foreground'}
                `}
              >
                <span className="shrink-0 block">{item.icon}</span>
                
                {isActive && (
                  <span className="absolute -inset-1.5 border-t-2 border-primary  pointer-events-none opacity-30" />
                )}
              </div>

              <span 
                className={`text-[10px] w-full text-center truncate px-1 mt-0.5 transition-colors block ${
                  isActive ? 'text-primary font-bold' : 'text-muted-foreground font-medium'
                }`}
              >
                {item.label}
              </span>
            </div>
          </Link>
        );
      })}

      <button
        onClick={onMenuClick}
        className="w-full flex flex-col items-center justify-center bg-transparent border-0 outline-hidden cursor-pointer min-w-0"
      >
        <div className="flex flex-col items-center justify-center w-full min-w-0 h-auto">
          
          <div 
            className={`
              flex items-center justify-center p-1 rounded-md transition-all duration-150
              active:scale-90 transform-gpu shrink-0 relative
              ${!isMainTabActive ? 'text-primary' : 'text-muted-foreground'}
            `}
          >
            <HiDotsHorizontal size={22} className="shrink-0 block" />
            
            {!isMainTabActive && (
              <span className="absolute -inset-0.5 border border-primary rounded-md pointer-events-none opacity-30" />
            )}
          </div>

          <span 
            className={`text-[10px] w-full text-center truncate px-1 mt-0.5 transition-colors block ${
              !isMainTabActive ? 'text-primary font-bold' : 'text-muted-foreground font-medium'
            }`}
          >
            More
          </span>
        </div>
      </button>
    </nav>
  );
}