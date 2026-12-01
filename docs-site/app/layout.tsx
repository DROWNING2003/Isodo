import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import './globals.css';
import { docsTranslations } from '@/lib/zh-cn';

export const metadata: Metadata = {
  title: {
    default: 'Isodo 沙箱',
    template: '%s | Isodo',
  },
  description: '用 Isodo 控制台管理隔离的 Linux 环境，通过 E2B SDK 和 CLI 接入应用。',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider i18n={{ locale: 'zh-CN', translations: docsTranslations }}>{children}</RootProvider>
      </body>
    </html>
  );
}
