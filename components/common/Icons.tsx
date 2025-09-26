import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;
type DuoToneIconProps = IconProps & { color1?: string; color2?: string };


const DuoToneIcon: React.FC<IconProps & { path1: string; path2: string; color1?: string; color2?: string }> = ({ path1, path2, color1 = "text-sky-200", color2 = "text-sky-600", ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path className={color1} d={path1} />
        <path className={color2} d={path2} />
    </svg>
);

export const HomeIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
    </svg>
);


// --- NEW STYLIZED ICONS BASED ON IMAGE ---

export const CRMIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#crm-gradient)"/>
        <circle cx="64" cy="52" r="18" fill="white" fillOpacity="0.9"/>
        <path d="M32 104C32 78.4772 46.4772 64 64 64C81.5228 64 96 78.4772 96 104H32Z" fill="white" fillOpacity="0.9"/>
        <defs><linearGradient id="crm-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#6EE7B7"/><stop offset="1" stopColor="#34D399"/></linearGradient></defs>
    </svg>
);

export const SiparisIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#siparis-gradient)"/>
        <path d="M38 42H90L82 86H46L38 42Z" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="52" cy="98" r="6" fill="white"/>
        <circle cx="76" cy="98" r="6" fill="white"/>
        <path d="M48 58H80" stroke="white" strokeWidth="6" strokeLinecap="round"/>
        <path d="M56 68H72" stroke="white" strokeWidth="6" strokeLinecap="round"/>
        <defs><linearGradient id="siparis-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#C4B5FD"/><stop offset="1" stopColor="#A78BFA"/></linearGradient></defs>
    </svg>
);

export const UrunIcon: React.FC<IconProps> = (props) => (
     <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#urun-gradient)"/>
        <rect x="34" y="56" width="60" height="40" rx="6" fill="white" fillOpacity="0.9"/>
        <rect x="46" y="32" width="60" height="40" rx="6" fill="white" fillOpacity="0.6"/>
        <defs><linearGradient id="urun-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#FBBF24"/><stop offset="1" stopColor="#F59E0B"/></linearGradient></defs>
    </svg>
);

export const FinansIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#finans-gradient)"/>
        <path d="M92 36L36 92" stroke="white" strokeWidth="10" strokeLinecap="round"/>
        <rect x="58" y="62" width="44" height="44" rx="4" transform="rotate(-45 58 62)" fill="white" fillOpacity="0.7"/>
        <defs><linearGradient id="finans-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#38BDF8"/><stop offset="1" stopColor="#0EA5E9"/></linearGradient></defs>
    </svg>
);

export const WorkflowIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#workflow-gradient)"/>
        <path d="M32 88L56 64L48 40L72 64L80 52L104 76" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8"/>
        <path d="M32 48C46 48 40 72 56 72" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        <defs><linearGradient id="workflow-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#93C5FD"/><stop offset="1" stopColor="#3B82F6"/></linearGradient></defs>
    </svg>
);

export const RaporlarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#raporlar-gradient)"/>
        <path d="M85.4558 42.5442C95.2132 52.3015 95.2132 67.6985 85.4558 77.4558C75.6985 87.2132 60.3015 87.2132 50.5442 77.4558L85.4558 42.5442Z" fill="white" fillOpacity="0.3"/>
        <path d="M77.4558 50.5442C67.6985 40.7868 52.3015 40.7868 42.5442 50.5442L77.4558 85.4558C87.2132 75.6985 87.2132 60.3015 77.4558 50.5442Z" fill="white" fillOpacity="0.9"/>
        <defs><linearGradient id="raporlar-gradient" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#F9A8D4"/><stop offset="1" stopColor="#EC4899"/></linearGradient></defs>
    </svg>
);

export const KampanyaIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#kampanya-gradient)"/>
        <path d="M36 36H72L92 56V92H36V36Z" fill="white" fillOpacity="0.8"/>
        <path d="M72 36L92 56H72V36Z" fill="white" fillOpacity="0.4"/>
        <defs><linearGradient id="kampanya-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#F87171"/><stop offset="1" stopColor="#EF4444"/></linearGradient></defs>
    </svg>
);

export const YardimIcon: React.FC<IconProps> = (props) => ( 
     <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#yardim-gradient)"/>
        <path d="M89.7846 75.3137L82.1249 71.015C81.1348 70.457 80.435 69.4182 80.435 68.2743V59.7257C80.435 58.5818 81.1348 57.543 82.1249 56.985L89.7846 52.6863C90.9854 52.0123 92.435 52.7016 92.435 54.0411V73.9589C92.435 75.2984 90.9854 75.9877 89.7846 75.3137Z" fill="white" fillOpacity="0.9"/>
        <path d="M45.8751 71.015L38.2154 75.3137C37.0146 75.9877 35.565 75.2984 35.565 73.9589V54.0411C35.565 52.7016 37.0146 52.0123 38.2154 52.6863L45.8751 56.985C46.8652 57.543 47.565 58.5818 47.565 59.7257V68.2743C47.565 69.4182 46.8652 70.457 45.8751 71.015Z" fill="white" fillOpacity="0.9"/>
        <path d="M71.015 82.1249L75.3137 89.7846C75.9877 90.9854 75.2984 92.435 73.9589 92.435H54.0411C52.7016 92.435 52.0123 90.9854 52.6863 89.7846L56.985 82.1249C57.543 81.1348 58.5818 80.435 59.7257 80.435H68.2743C69.4182 80.435 70.457 81.1348 71.015 82.1249Z" fill="white" fillOpacity="0.9"/>
        <path d="M56.985 45.8751L52.6863 38.2154C52.0123 37.0146 52.7016 35.565 54.0411 35.565H73.9589C75.2984 35.565 75.9877 37.0146 75.3137 38.2154L71.015 45.8751C70.457 46.8652 69.4182 47.565 68.2743 47.565H59.7257C58.5818 47.565 57.543 46.8652 56.985 45.8751Z" fill="white" fillOpacity="0.9"/>
        <circle cx="64" cy="64" r="10" fill="white" fillOpacity="0.9"/>
        <defs><linearGradient id="yardim-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#60A5FA"/><stop offset="1" stopColor="#2563EB"/></linearGradient></defs>
    </svg>
);

export const AyarlarIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#ayarlar-gradient)"/>
        <path d="M88 40H40L64 72L88 40Z" fill="white" fillOpacity="0.5"/>
        <path d="M88 88H40L64 56L88 88Z" fill="white" fillOpacity="0.9"/>
        <defs><linearGradient id="ayarlar-gradient" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#9CA3AF"/><stop offset="1" stopColor="#6B7280"/></linearGradient></defs>
    </svg>
);

export const SagrimIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="url(#sagrim-gradient)"/>
        <path d="M36 92L64 64L92 92" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 64L64 36L92 64" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6"/>
        <defs><linearGradient id="sagrim-gradient" x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#2DD4BF"/><stop offset="1" stopColor="#14B8A6"/></linearGradient></defs>
    </svg>
);

export const YeniIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="128" height="128" rx="28" fill="#F1F5F9"/>
        <path d="M64 40V88" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round"/>
        <path d="M88 64L40 64" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round"/>
    </svg>
);


// --- DOCK ICONS ---

export const TelefonIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#telefon-gradient)"/>
        <path d="M51.5 48.5C49.3333 48.5 41.6 51.4 40 46C38.4 40.6 47 30 47 30C47 30 38.4 21.4 40 17C41.6 12.6 49.3333 15.5 51.5 15.5C53.6667 15.5 59.5 13.5 61.5 18.5C63.5 23.5 56.5 32 56.5 32L61.5 44.5C63.5 49.5 53.6667 48.5 51.5 48.5Z" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 32H38" stroke="white" strokeWidth="4" strokeLinecap="round"/>
        <defs><linearGradient id="telefon-gradient" x1="40" y1="0" x2="40" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#22C55E"/></linearGradient></defs>
    </svg>
);

export const MesajIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#mesaj-gradient)"/>
        <circle cx="28" cy="40" r="5" fill="white"/>
        <circle cx="40" cy="40" r="5" fill="white"/>
        <circle cx="52" cy="40" r="5" fill="white"/>
        <defs><linearGradient id="mesaj-gradient" x1="40" y1="0" x2="40" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#60A5FA"/><stop offset="1" stopColor="#3B82F6"/></linearGradient></defs>
    </svg>
);

export const KlasorIcon: React.FC<IconProps> = (props) => (
     <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#klasor-gradient)"/>
        <path d="M20 55L35 40L30 25L45 40L50 35.5L65 47.5" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8"/>
        <path d="M20 30C29 30 25 45 35 45" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <defs><linearGradient id="klasor-gradient" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#FBBF24"/><stop offset="1" stopColor="#F59E0B"/></linearGradient></defs>
    </svg>
);

export const DockCRMIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#dock-crm-gradient)"/>
        <path d="M22 22H45L58 35V58H22V22Z" fill="white" fillOpacity="0.8"/>
        <path d="M45 22L58 35H45V22Z" fill="white" fillOpacity="0.4"/>
        <defs><linearGradient id="dock-crm-gradient" x1="40" y1="0" x2="40" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#F87171"/><stop offset="1" stopColor="#EF4444"/></linearGradient></defs>
    </svg>
);

export const DockPazaryeriIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#dock-pazaryeri-gradient)"/>
        <path d="M53.41 26.59C60.7782 33.9581 60.7782 46.0419 53.41 53.41C46.0419 60.7782 33.9581 60.7782 26.59 53.41L53.41 26.59Z" fill="white" fillOpacity="0.3"/>
        <path d="M48.41 31.59C41.0419 24.2218 28.9581 24.2218 21.59 31.59L48.41 58.41C55.7782 51.0419 55.7782 38.9581 48.41 31.59Z" fill="white" fillOpacity="0.9"/>
        <defs><linearGradient id="dock-pazaryeri-gradient" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#F9A8D4"/><stop offset="1" stopColor="#EC4899"/></linearGradient></defs>
    </svg>
);

export const DockFinansIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#dock-finans-gradient)"/>
        <path d="M25 24H55V32H35V39H52V47H35V60H25V24Z" fill="white"/>
        <defs><linearGradient id="dock-finans-gradient" x1="40" y1="0" x2="40" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#38BDF8"/><stop offset="1" stopColor="#0EA5E9"/></linearGradient></defs>
    </svg>
);

export const DockYeniIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="80" height="80" rx="20" fill="url(#dock-yeni-gradient)"/>
        <path d="M40 25V55" stroke="white" strokeWidth="6" strokeLinecap="round"/>
        <path d="M55 40L25 40" stroke="white" strokeWidth="6" strokeLinecap="round"/>
        <defs><linearGradient id="dock-yeni-gradient" x1="40" y1="0" x2="40" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#C4B5FD"/><stop offset="1" stopColor="#A78BFA"/></linearGradient></defs>
    </svg>
);


// --- UTILITY & OTHER ICONS (Unchanged) ---
// FIX: Added BellIcon to be used in the main application header for notifications.
export const BellIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
);
export const BoltIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>;
export const BuildingStorefrontIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 18.75a.75.75 0 00.75-.75V15.75a.75.75 0 00-1.5 0v2.25a.75.75 0 00.75.75z" path2="M3 9.75a.75.75 0 01.75-.75h16.5a.75.75 0 01.75.75v10.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V9.75zM5.25 5.25a.75.75 0 01.75-.75H18a.75.75 0 01.75.75v.25a.75.75 0 01-1.5 0V6h-1.018a.75.75 0 010-1.5h1.018a2.25 2.25 0 00-2.25-2.25H7.5a2.25 2.25 0 00-2.25 2.25v.25a.75.75 0 01-1.5 0V5.25z" {...props} />;
export const ArrowsRightLeftIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M19.5 12c0-5.233-4.267-9.5-9.5-9.5S.5 6.767.5 12s4.267 9.5 9.5 9.5 9.5-4.267 9.5-9.5z" path2="M15 8.25a.75.75 0 00-1.06-1.06L10.75 10.38v-2.63a.75.75 0 00-1.5 0v4.5a.75.75 0 00.75.75h4.5a.75.75 0 000-1.5H11.81l3.19-3.19a.75.75 0 000-1.06z" {...props} />;
export const UserCircleIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 15a3 3 0 100-6 3 3 0 000 6z" path2="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12 17.25a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" {...props} />;
export const EyeIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.432 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
export const EyeSlashIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
);
export const KeyIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M15.75 5.25a3 3 0 00-3-3H9.375a3 3 0 00-3 3v.75" path2="M16.5 7.5h-9a.75.75 0 00-.75.75v10.5a.75.75 0 00.75.75h9a.75.75 0 00.75-.75V8.25a.75.75 0 00-.75-.75z" {...props} />;
export const ClipboardIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
    </svg>
);
export const TrashIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);
export const IdentificationIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M15 9a3 3 0 100-6 3 3 0 000 6z" path2="M2.25 5.25A3 3 0 015.25 2.25h13.5a3 3 0 013 3v13.5a3 3 0 01-3 3H5.25a3 3 0 01-3-3V5.25zM5.25 15.75a.75.75 0 01.75-.75h8.25a.75.75 0 010 1.5H6a.75.75 0 01-.75-.75zM6 18a.75.75 0 000 1.5h4.5a.75.75 0 000-1.5H6z" {...props} />;
export const CheckCircleIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
export const PencilIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
);
// Kept for compatibility if other components use them
export const SparklesIcon: React.FC<DuoToneIconProps> = ({ color1="text-amber-200", color2="text-amber-400", ...props }) => <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" {...props}><path className={color1} d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5h2.25a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.834a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 101.06-1.06l-1.59-1.59zM6.166 7.758a.75.75 0 00-1.06-1.06L3.515 8.29a.75.75 0 101.061 1.06l1.59-1.59zM3 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H3.75A.75.75 0 013 12z" /><path className={color2} d="M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" /></svg>;
export const DocumentChartBarIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M15.75 2.25L18.75 5.25" path2="M3 3.75A.75.75 0 013.75 3h10.5a.75.75 0 01.75.75v10.5a.75.75 0 01-1.5 0V5.06l-2.72-2.72H3.75A.75.75 0 003 3.75zM9 12a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0v-6A.75.75 0 019 12zM12.75 15a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75z" {...props} />;
export const ClockIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
export const ExclamationTriangleIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
);
export const ChartPieIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M10.5 6a7.5 7.5 0 1010.5 7.5h-7.5V6z" path2="M3.75 12a8.25 8.25 0 1116.5 0 8.25 8.25 0 01-16.5 0z" {...props} />;
export const InboxStackIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M6.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" path2="M3 5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25v5.018a.75.75 0 01-1.5 0V6.75a.75.75 0 00-.75-.75H5.25a.75.75 0 00-.75.75v3.518a.75.75 0 01-1.5 0V5.25zM3.75 14.25a2.25 2.25 0 012.25-2.25h12a2.25 2.25 0 012.25 2.25v5.25a2.25 2.25 0 01-2.25-2.25H6a2.25 2.25 0 01-2.25-2.25v-5.25z" {...props} />;
export const FaceSmileIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25z" path2="M12 8.25a.75.75 0 01.75.75v.008a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm3.75 4.5a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008zm-7.5 0a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008zM12 15a2.25 2.25 0 01-2.248-2.007.75.75 0 011.496-.038 1.001 1.001 0 001.504 0 .75.75 0 011.496.038A2.25 2.25 0 0112 15z" {...props} />;
export const FaceFrownIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25z" path2="M12 8.25a.75.75 0 01.75.75v.008a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm3.75 4.5a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008zm-7.5 0a.75.75 0 00-1.5 0v.008a.75.75 0 001.5 0v-.008zM12 16.5a2.25 2.25 0 01-2.248-2.007.75.75 0 011.496-.038 1.001 1.001 0 001.504 0 .75.75 0 011.496.038A2.25 2.25 0 0112 16.5z" {...props} />;
export const InstagramIconSvg: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <defs><radialGradient id="insta-gradient" r="150%" cx="30%" cy="107%"><stop stopColor="#fdf497" offset="0" /><stop stopColor="#fdf497" offset="0.05" /><stop stopColor="#fd5949" offset="0.45" /><stop stopColor="#d6249f" offset="0.6" /><stop stopColor="#285AEB" offset="0.9" /></radialGradient></defs>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.116 0-3.472.012-4.695.068-2.9.132-4.143 1.38-4.275 4.275-.056 1.222-.068 1.578-.068 4.695s.012 3.472.068 4.695c.132 2.9 1.38 4.143 4.275 4.275 1.223.056 1.58.068 4.695.068s3.472-.012 4.695-.068c2.9-.132 4.143-1.38 4.275-4.275.056-1.222.068-1.578-.068-4.695s-.012-3.472-.068-4.695c-.132-2.9-1.38-4.143-4.275-4.275-1.223-.056-1.58-.068-4.695-.068zm0 3.678a6.357 6.357 0 100 12.714 6.357 6.357 0 000-12.714zm0 1.802a4.555 4.555 0 110 9.11 4.555 4.555 0 010-9.11zm4.868-3.648a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" fill="url(#insta-gradient)" />
  </svg>
);
export const FacebookIconSvg: React.FC<IconProps> = (props) => <svg viewBox="0 0 24 24" fill="#1877F2" {...props}><path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96s4.46 9.96 9.96 9.96c5.5 0 9.96-4.46 9.96-9.96S17.5 2.04 12 2.04zm2.62 6.44h-1.6v-1.2c0-.44.2-.62.6-.62h.96v-1.6H12.9c-1.8 0-2.52 1.06-2.52 2.5v.92h-1.6v1.6h1.6v4.8h1.92v-4.8h1.6l.24-1.6z" /></svg>;
export const WhatsAppIconSvg: React.FC<IconProps> = (props) => <svg viewBox="0 0 24 24" fill="#25D366" {...props}><path d="M12.04 2.01C6.58 2.01 2.13 6.46 2.13 12.02c0 1.8.48 3.5 1.34 4.95l-1.4 5.02 5.13-1.37c1.4.82 3.03 1.28 4.74 1.28h.01c5.46 0 9.9-4.45 9.9-9.92s-4.44-9.9-9.89-9.9zm4.2 12.44c-.2.34-.73.54-1.48.28-.75-.26-1.58-1.04-2.18-1.72-.6-.68-1.54-1.5-1.54-1.5s-.16-.18-.32-.34c-.16-.16-.3-.22-.44-.22-.14 0-.3.02-.44.02s-.34.04-.5.22c-.16.18-.58.7-.58.7s-.6 1.48-.9 1.64c-.3.16-.6.12-.86-.04-.26-.16-1.12-.4-2.14-1.26-1.02-.86-1.7-1.92-1.94-2.26-.24-.34-.04-.54.14-.72.18-.18.34-.3.44-.42.1-.12.16-.24.22-.38.06-.14.02-.26-.06-.38-.08-.12-.76-1.8-1.04-2.56-.28-.74-.56-.64-.76-.64-.2 0-.44.02-.64.02-.2 0-.5.08-.76.38s-1.02 1-1.02 2.46c0 1.46 1.04 2.86 1.18 3.06.14.2 1.48 2.3 3.6 3.2 2.14.9 2.5.8 3.12.52.62-.28 1.4-.64 1.6-1.22.2-.58.2-.86.14-1s-.2-.26-.4-.4z" /></svg>;
export const TikTokIconSvg: React.FC<IconProps> = (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12.525.02c1.31-.02 2.61-.01 3.91.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.01-1.58-.48-3.16-1.5-4.45-1.02-1.3-2.56-2-4.16-1.98v3.61c0 2.11-.02 4.22-.01 6.33 0 1.53.38 3.03 1.23 4.29 1.93 2.82 4.63 4.28 7.68 4.28v-4.01c-1.38.03-2.76-.32-3.96-1.07-.46-.28-.83-.68-1.1-1.18-.38-.69-.5-1.53-.5-2.35v-2.3H9.98v-3.48c.02-2.12.02-4.24 0-6.36Z" /></svg>;
export const ChatBubbleOvalLeftEllipsisIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
export const VideoCameraIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M15.75 5.25v3.375c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125V5.25m11.25 0a2.625 2.625 0 00-5.25 0v3.375c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125V5.25z" path2="M19.5 8.25l-3.75 3.75v-6l3.75 3.75z" {...props} />;
export const PhotoIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M6.75 7.5a.75.75 0 000 1.5h.008a.75.75 0 000-1.5H6.75z" path2="M3.75 4.5A2.25 2.25 0 016 2.25h12A2.25 2.25 0 0120.25 4.5v12.75a.75.75 0 01-1.5 0V8.25l-4.22 4.22a.75.75 0 01-1.06 0l-1.91-1.91a.75.75 0 00-1.06 0l-3.22 3.22V19.5a2.25 2.25 0 01-2.25-2.25v-12.75z" {...props} />;
export const DocumentTextIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M8.25 6.75h7.5v.008h-7.5V6.75z" path2="M3.75 3A2.25 2.25 0 016  .75h12A2.25 2.25 0 0120.25 3v18A2.25 2.25 0 0118 23.25H6A2.25 2.25 0 013.75 21V3zm3.75 9.75h6v.008h-6v-.008z" {...props} />;
export const PackageIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.03 1.125 0 1.131.094 1.976 1.057 1.976 2.192V7.5" path2="M3.75 9.75v10.125c0 .621.504 1.125 1.125 1.125h14.25c.621 0 1.125-.504 1.125-1.125V9.75" {...props} />;
export const ProductsIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 7.5a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" path2="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25-2.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" {...props} />;
export const MegaphoneIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M10.5 5.25a.75.75 0 00-1.5 0v8.25a.75.75 0 001.5 0V5.25z" path2="M3.75 9.75a.75.75 0 01.75-.75h.75a.75.75 0 010 1.5h-.75a.75.75 0 01-.75-.75zM6.75 9.75a.75.75 0 01.75-.75h.75a.75.75 0 010 1.5h-.75a.75.75 0 01-.75-.75zM13.875 2.125a.75.75 0 00-1.061 0l-5.625 5.625a.75.75 0 000 1.06l5.625 5.625a.75.75 0 001.06-1.06l-5.094-5.094 5.094-5.094a.75.75 0 000-1.061z" {...props} />;
export const CalculatorIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75A2.25 2.25 0 0015.75 1.5h-2.25" path2="M10.5 1.5a.75.75 0 01.75.75V3a.75.75 0 01-1.5 0V2.25A.75.75 0 0110.5 1.5z" {...props} />;
export const CogIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 9a3 3 0 100 6 3 3 0 000-6z" path2="M12 21a9 9 0 100-18 9 9 0 000 18z" {...props} />;
export const UserGroupIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M10.5 6a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z" path2="M15.75 6a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5zM4.5 19.5a3 3 0 013-3h9a3 3 0 013 3v.5a.5.5 0 01-1 0V19.5a2 2 0 00-2-2h-9a2 2 0 00-2 2v.5a.5.5 0 01-1 0V19.5z" {...props} />;
{/* FIX: Add ArrowRightIcon and SlackIcon to resolve import errors. */}
export const ArrowRightIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
);
export const SlackIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M5.04,11.02 A2.4,2.4 0 0,1 7.44,8.62 h4.54 a2.4,2.4 0 0,1 2.4,2.4 v0 A2.4,2.4 0 0,1 11.98,13.42 H7.44 A2.4,2.4 0 0,1 5.04,11.02 Z"/>
        <path d="M12.98,5.04 A2.4,2.4 0 0,1 15.38,2.64 v4.54 a2.4,2.4 0 0,1 -2.4,2.4 h0 A2.4,2.4 0 0,1 10.58,7.18 V2.64 A2.4,2.4 0 0,1 12.98,5.04 Z"/>
        <path d="M12.98,18.96 A2.4,2.4 0 0,1 10.58,21.36 H6.04 a2.4,2.4 0 0,1 -2.4,-2.4 v0 A2.4,2.4 0 0,1 6.04,16.56 h4.54 A2.4,2.4 0 0,1 12.98,18.96 Z"/>
        <path d="M18.96,12.98 A2.4,2.4 0 0,1 16.56,15.38 v-4.54 a2.4,2.4 0 0,1 2.4,-2.4 h0 A2.4,2.4 0 0,1 21.36,10.84 v4.54 A2.4,2.4 0 0,1 18.96,12.98 Z"/>
    </svg>
);
export const TrophyIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M16.5 18.75h-9a.75.75 0 000 1.5h9a.75.75 0 000-1.5z" path2="M12 2.25c-3.314 0-6 2.686-6 6v1.5a.75.75 0 001.5 0V8.25A4.5 4.5 0 0112 3.75a4.5 4.5 0 014.5 4.5v1.5a.75.75 0 001.5 0V8.25c0-3.314-2.686-6-6-6zM5.25 12a.75.75 0 00-.75.75v3c0 .414.336.75.75.75h13.5a.75.75 0 00.75-.75v-3a.75.75 0 00-.75-.75H5.25z" {...props} />;
export const ChevronDownIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>;
export const ShareIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M7.5 14.25a3 3 0 100-4.5 3 3 0 000 4.5z" path2="M16.5 6.75a3 3 0 100-4.5 3 3 0 000 4.5zM16.5 21.75a3 3 0 100-4.5 3 3 0 000 4.5z" {...props} />;
export const ChartBarIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12 3v18" path2="M3.75 9.75h16.5a.75.75 0 01.75.75v3a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75v-3a.75.75 0 01.75-.75z" {...props} />;
export const PresentationChartLineIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h12A2.25 2.25 0 0020.25 14.25V3M3.75 21h16.5M16.5 3.75h.008v.008H16.5V3.75z" /></svg>;
export const ArrowTrendingUpIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.182 3.182m3.182-3.182v4.5m-7.5-10.5H21M8.25 6h12M8.25 12h12M8.25 18h12M3.75 6.75h.008v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>;
export const WifiIcon: React.FC<IconProps> = (props) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.136 11.886a8.25 8.25 0 0111.668 0M2 8.732a11.25 11.25 0 0115.916 0M12 18.75a.375.375 0 110-.75.375.375 0 010 .75z" /></svg>;

export const EnvelopeIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.9-3.443l.942.942a.75.75 0 010 1.06l-.942.942" path2="M3 13.5V18a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18v-4.5l-9 4.5-9-4.5z" {...props} />;
export const ClipboardDocumentCheckIcon: React.FC<DuoToneIconProps> = (props) => <DuoToneIcon path1="M12.75 4.5l-4.5 4.5-1.5-1.5" path2="M19.5 2.25a2.25 2.25 0 012.25 2.25v13.5a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 18V4.75a2.25 2.25 0 012.25-2.25h1.5a.75.75 0 01.75.75v1.5h7.5v-1.5a.75.75 0 01.75-.75h1.5z" {...props} />;
export const ArrowLeftOnRectangleIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
    </svg>
);