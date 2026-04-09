'use client';

import { DailyProvider } from '@daily-co/daily-react';

export default function RoomLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DailyProvider>{children}</DailyProvider>;
}
