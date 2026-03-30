
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { LucideChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function ScoreInput() {
  const [selected, setSelected] = useState<string | number>("");
  const options = [1, 2, 3, 5, 8, 13];

  return (
    <div>
      <Menu as="div" className="relative inline-block w-32">
        {({ open }) => (
          <>
            <MenuButton className="inline-flex w-full justify-between gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/5 hover:bg-white/20 focus:outline-none">
              <input
                type="text"
                value={selected}
                readOnly
                placeholder="Select score"
                className="bg-transparent outline-none w-20 text-white placeholder-gray-400"
              />
              <LucideChevronDown aria-hidden="true" className="-mr-1 size-5 text-gray-400" />
            </MenuButton>
            <MenuItems
              transition
              className="absolute right-0 z-10 mt-2 w-32 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
            >
              <div className="py-1">
                {options.map((option) => (
                  <MenuItem key={option}>
                    {({ active }) => (
                      <button
                        type="button"
                        onClick={() => setSelected(option)}
                        className={`block w-full text-left px-4 py-2 text-sm ${active ? 'bg-white/5 text-white' : 'text-gray-300'}`}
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