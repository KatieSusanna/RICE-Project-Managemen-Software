
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { LucideChevronDown } from 'lucide-react';
import { useState } from 'react';

type ScoreInputProps = {
  id?: string;
};

export default function ScoreInput({ id }: ScoreInputProps) {
  const [selected, setSelected] = useState<string | number>("");
  const options = [1, 2, 3, 5, 8, 13];

  return (
    <div className="relative w-14">
      <Menu as="div" className="w-full">
        {() => (
          <>
            <MenuButton className="w-full flex items-center justify-between gap-1 rounded-md border border-gray-500 bg-gray-50 dark:bg-gray-400 px-1 py-1 text-sm font-normal text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition min-h-7">
              <input
                id={id}
                type="text"
                value={selected}
                readOnly
                placeholder="Select"
                className="bg-transparent outline-none w-6 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-50 cursor-pointer text-center"
                tabIndex={-1}
              />
              <LucideChevronDown aria-hidden="true" className="ml-1 size-3 text-gray-400 dark:text-gray-200" />
            </MenuButton>
            <MenuItems
              transition
              className="absolute right-0 z-20 mt-2 w-full origin-top-right rounded-md bg-white dark:bg-gray-700 shadow-lg border border-gray-200 dark:border-gray-600 focus:outline-none min-w-[3rem]"
            >
              <div className="py-1">
                {options.map((option) => (
                  <MenuItem key={option}>
                    {({ active }) => (
                      <button
                        type="button"
                        onClick={() => setSelected(option)}
                        className={`block w-full text-center px-2 py-1 text-sm rounded ${active ? 'bg-blue-100 dark:bg-gray-600 text-blue-700 dark:text-white' : 'text-gray-700 dark:text-gray-100'}`}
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