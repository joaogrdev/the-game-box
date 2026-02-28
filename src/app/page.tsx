'use client';

import { AnimatedThemeToggler } from '@/src/components/ui/animated-theme-toggler';
import { toast } from 'sonner';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <button type="button" onClick={() => toast.success('Hello World')}>
        Hello World
      </button>
      <AnimatedThemeToggler />
    </main>
  );
}
