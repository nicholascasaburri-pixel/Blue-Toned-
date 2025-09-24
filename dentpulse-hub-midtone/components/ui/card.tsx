import React from 'react';
export function Card({className='',children}:{className?:string;children:React.ReactNode}){
  return <div className={`tile ${className}`}>{children}</div>;
}
export function CardHeader({className='',children}:{className?:string;children:React.ReactNode}){
  return <div className={`px-6 pt-5 pb-2 ${className}`}>{children}</div>;
}
export function CardContent({className='',children}:{className?:string;children:React.ReactNode}){
  return <div className={`px-6 pb-6 ${className}`}>{children}</div>;
}
export function CardTitle({className='',children}:{className?:string;children:React.ReactNode}){
  return <h3 className={`font-semibold text-brand ${className}`}>{children}</h3>;
}
