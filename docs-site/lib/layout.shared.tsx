import { BookOpen, Braces, LayoutDashboard } from 'lucide-react';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const githubUrl = 'https://github.com/DROWNING2003/Isodo';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="isodo-brand">
          <img className="isodo-brand-mark" src="/isodo-mascot.png" alt="" />
          <span>isodo</span>
        </span>
      ),
    },
    githubUrl,
    links: [
      { icon: <BookOpen />, text: '文档', url: '/docs', active: 'nested-url' },
      { icon: <Braces />, text: 'API 参考', url: '/docs/sandbox/api', active: 'url' },
      { icon: <LayoutDashboard />, text: '控制台', url: '/console' },
    ],
  };
}
