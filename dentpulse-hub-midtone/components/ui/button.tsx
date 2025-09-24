import React from 'react';
type P = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'accent'|'outline'|'ghost', size?: 'sm'|'md'|'lg', className?: string };
export function Button({ variant='accent', size='md', className='', ...props }: P){
  const base = 'inline-flex items-center justify-center font-medium transition rounded-xl';
  const sizes = size==='sm' ? 'px-3 py-1.5 text-sm' : size==='lg' ? 'px-5 py-3 text-base' : 'px-4 py-2 text-sm';
  const v = variant==='outline' ? 'btn-outline' : variant==='ghost' ? 'hover:bg-white/50 text-brand' : 'btn-accent';
  return <button className={`${base} ${sizes} ${v} ${className}`} {...props}/>;
}
