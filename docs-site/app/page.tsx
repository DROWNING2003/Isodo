import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Braces, Terminal } from 'lucide-react';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions, githubUrl } from '@/lib/layout.shared';

export default function Home() {
  return (
    <>
      <HomeLayout {...baseOptions()}>
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-12">
          <div className="grid items-center gap-10 py-16 sm:grid-cols-[1.2fr_1fr] sm:py-24">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Isodo 沙箱</h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-fd-muted-foreground sm:text-lg">
                运行、试验和交付代码的隔离 Linux 环境。用 Isodo 控制台管理沙箱，用 E2B SDK 或 CLI 接入你的应用。
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground hover:bg-fd-primary/90" href="/console">
                  进入控制台 <ArrowRight size={16} aria-hidden />
                </a>
                <Link className="inline-flex items-center rounded-md border bg-fd-background px-4 py-2.5 text-sm font-medium hover:bg-fd-accent" href="/docs/sandbox/quickstart">
                  快速开始
                </Link>
              </div>
            </div>
            <Image className="mx-auto h-auto w-40 rounded-[22%] sm:w-64" src="/isodo-mascot.png" width={342} height={316} alt="" unoptimized preload />
          </div>
          <section className="border-t py-10" aria-label="开始使用">
            <Cards className="lg:grid-cols-3">
              <Card icon={<Terminal />} title="连接终端" description="用 E2B CLI 启动沙箱并连接 PTY。" href="/docs/sandbox/cli" />
              <Card icon={<Braces />} title="接入 SDK" description="在应用里运行命令、读写文件和管理沙箱。" href="/docs/sandbox/sdk" />
              <Card icon={<BookOpen />} title="模板和快照" description="构建可复用的环境，用快照启动新沙箱。" href="/docs/sandbox/templates" />
            </Cards>
          </section>
        </div>
      </HomeLayout>
      <footer className="mt-auto border-t text-sm text-fd-muted-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-12">
          <span>© {new Date().getUTCFullYear()} Isodo</span>
          <nav aria-label="站点信息" className="flex flex-wrap gap-4 [&_a:hover]:text-fd-foreground [&_a:hover]:underline [&_a:hover]:underline-offset-4">
            <Link href="/docs">文档</Link>
            <Link href="/docs/sandbox/api">API 参考</Link>
            <a href={githubUrl}>GitHub</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
