import React from 'react'

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'danger' | 'active'
  size?: 'sm' | 'md'
}

export function TBtn({ variant = 'default', size = 'md', className = '', children, ...rest }: BtnProps) {
  const base = 'font-vt tracking-wider cursor-pointer border transition-all duration-100 disabled:opacity-40'
  const sz   = size === 'sm' ? 'px-2 py-1 text-sm' : 'px-3 py-1.5 text-base'
  const v = {
    default: 'border-terminal-border text-green-dim hover:border-green-neon hover:text-green-neon hover:bg-green-dark',
    primary: 'border-green-mid  text-green-neon',
    danger:  'border-red-800    text-red-neon hover:bg-red-neon hover:text-terminal-bg',
    active:  'bg-green-neon     text-terminal-bg border-green-neon',
  }[variant]
  return (
    <button className={`${base} ${sz} ${v} ${className}`} {...rest}>
      {children}
    </button>
  )
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function TInput({ className = '', ...rest }: InputProps) {
  return (
    <input
      className={`bg-terminal-bg2 border border-terminal-border text-green-neon
        font-mono text-xs px-2 py-1.5 outline-none tracking-wider
        focus:border-green-mid placeholder-green-dim ${className}`}
      {...rest}
    />
  )
}

interface LabelProps { children: React.ReactNode; className?: string }
export function PanelLabel({ children, className = '' }: LabelProps) {
  return (
    <div className={`text-[10px] tracking-[3px] text-green-dim border-b border-terminal-border pb-1.5 mb-2 font-mono ${className}`}>
      {children}
    </div>
  )
}
