'use client'
import { useRouter, usePathname } from 'next/navigation';
export default function LanguageSwitcher() {   
      const router = useRouter();
  const pathname = usePathname();
    const changeLanguage = (locale: string) => {
        router.push(`/${locale}${pathname.replace(/^\/(vi|en)/, '')}`);
    };
    return (
        <div className="flex gap-2">
            <button onClick={() => changeLanguage('vi')}>🇻🇳 Tiếng Việt</button>
            <button onClick={() => changeLanguage('en')}>🇬🇧 English</button>
        </div>
    )
}