import { useAppStore } from '@/store/app';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const { toggleTheme, theme } = useAppStore();

  const handleToggleTheme = () => {
    toggleTheme();
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    toast.success(`Switched to ${newTheme} mode`, {
      description: `Theme changed to ${newTheme} mode successfully!`,
    });
  };

  return (
    <div className={cn('w-screen h-screen bg-neutral-200 text-neutral-700 dark:bg-black dark:text-neutral-200 flex flex-col items-center justify-center gap-6')}>
      <h1 className='text-4xl font-bold text-center'>
        Ready for some <br />
        <span className='bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent'>Good vibes?</span>
      </h1>
      <Button onClick={handleToggleTheme} variant="outline" className='cursor-pointer' size="lg">
        {theme === 'dark' ? <Sun className="mr-2 h-5 w-5" /> : <Moon className="mr-2 h-5 w-5" />}
        Toggle Theme
      </Button>
    </div>
  );
}

