import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// O tailwind-merge precisa conhecer a escala de texto própria, senão trata text-body-m como cor.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'hero',
            'h2',
            'h3',
            'h4',
            'month',
            'month-big',
            'body-l',
            'body-m',
            'day',
            'day-l',
            'label',
            'nav',
            'button',
            'price-l',
            'price-s',
            'logo',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
