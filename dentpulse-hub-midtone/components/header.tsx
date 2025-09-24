"use client";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header(){
  return(
    <header className='sticky top-0 z-40'>
      <div className='mx-auto max-w-7xl px-6 py-4 flex items-center justify-between tile'>
        <Link href='/' className='flex items-center gap-3'>
          <div className='h-9 w-9 rounded-2xl btn-accent grid place-items-center text-white font-bold'>DP</div>
          <span className='font-semibold text-brand'>DentPulse</span>
        </Link>
        <nav className='hidden md:flex items-center gap-6 text-sm text-muted'>
          <a href='#features'>Features</a>
          <a href='#hub'>Business Hub</a>
          <a href='#preview'>Preview</a>
          <a href='#pricing'>Pricing</a>
          <a href='#security'>Security</a>
          <Link href='/app' className='font-medium text-brand'>Open App</Link>
        </nav>
        <div className='flex items-center gap-2'>
          <Link href='/app'><Button variant='outline' className='rounded-xl'>Sign in</Button></Link>
          <Button className='rounded-xl'>Book a demo</Button>
        </div>
      </div>
    </header>
  );
}
