
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { LucideChevronDown } from 'lucide-react';
import { useState } from 'react';

type ScoreInputProps = {
  id?: string;
  value: string | number;
  onChange: (value: string | number) => void;
};

export default function ScoreInput({ id, value, onChange }: ScoreInputProps) {
  const options = [1, 2, 3, 5, 8, 13];

  return (
    <div className="relative w-16">
      <Menu as="div" className="w-full">
        {() => (
          <>
            <MenuButton className="w-full flex items-center justify-between gap-1 rounded border border-gray-300 bg-gray-100 px-2 py-1 text-sm font-medium text-gray-800 hover:bg-gray-200 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition min-h-7">
              <span className="w-full text-center truncate select-none">
                {value || <span className="text-gray-400">Select</span>}
              </span>
              <LucideChevronDown aria-hidden="true" className="ml-1 size-3 text-gray-400" />
            </MenuButton>
            <MenuItems
              transition
              className="absolute right-0 z-20 mt-2 w-full origin-top-right rounded border border-gray-200 bg-white shadow focus:outline-none min-w-[3rem]"
            >
              <div className="py-1">
                {options.map((option) => (
                  <MenuItem key={option}>
                    {({ active }) => (
                      <button
                        type="button"
                        onClick={() => onChange(option)}
                        className={`block w-full text-center px-2 py-1 text-sm rounded ${active ? 'bg-blue-100 text-blue-700' : 'text-gray-800'}`}
                      >
                        {option}
                      </button>
                    )}
                  </MenuItem>
                ))}
              </div>
            </MenuItems>
          </>
        )}
      </Menu>
    </div>
  );
}