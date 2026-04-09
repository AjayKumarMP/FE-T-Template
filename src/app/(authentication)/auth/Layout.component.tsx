import Image from 'next/image';
import Script from 'next/script';

import { RECAPTCHA_SITE_KEY } from '@/constants';

export function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
      />
      <div className="min-h-screen w-full lg:grid lg:grid-cols-2">
        <div className="flex h-full flex-col justify-between gap-16 p-10">
          <Image
            src="/images/logo_full.svg"
            alt="Tavus Logo"
            width={84}
            height={32}
            priority
          />
          <div className="mx-auto grid w-full max-w-sm gap-6">{children}</div>
          <div></div>
        </div>
        <div className="hidden h-screen py-2 lg:block">
          <img
            src="/images/bcg_auth_page2.png"
            alt="Image"
            className="size-full rounded-s-md object-cover object-left dark:brightness-[0.2] dark:grayscale"
          />
        </div>
      </div>
    </>
  );
}
