import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { Home } from 'lucide-react';

export default function NotFound() {

  return (
    <div className={cn('w-screen h-screen bg-neutral-200 text-neutral-700 dark:bg-black dark:text-neutral-200 flex flex-col items-center justify-center gap-6')}>
      <div className="text-center space-y-4">
        <h1 className='text-8xl font-bold'>404</h1>
        <h2 className='text-2xl font-semibold'>Page Not Found</h2>
        <p className='text-neutral-500 dark:text-neutral-400'>
          Oops! The page you're looking for doesn't exist.
        </p>
      </div>
      <Link to="/">
        <Button variant="outline" className='cursor-pointer' size="lg">
          <Home className="mr-2 h-5 w-5" />
          Back to Home
        </Button>
      </Link>
    </div>
  );
}

