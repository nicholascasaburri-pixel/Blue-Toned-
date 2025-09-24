import React from 'react';
export function Badge({children,className=''}:{children:React.ReactNode;className?:string}){
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700 border border-blue-200 ${className}`}>{children}</span>;
}
