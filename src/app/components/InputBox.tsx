'use client';

import { useThemeMount } from "@/hooks/useThemeMount";

interface ThemedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export default function InputBox({ className = '', ...props }: ThemedInputProps) {
    const { theme, mounted } = useThemeMount();
    
    const inputClasses = mounted && theme === 'dark'
      ? `w-[400px] p-4 bg-gray-600 border border-gray-600 placeholder-gray-100 text-white focus:ring-blue-500 focus:border-blue-500 border rounded-xl text-base`
      : `w-[400px] p-4 text-gray-900 border border-gray-500 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500`;

    return ( <input className={`${inputClasses} ${className}`} {...props} /> );
}