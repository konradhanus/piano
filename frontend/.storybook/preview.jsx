import '../src/design-system/tokens/atelier.css';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    layout: 'padded',
    backgrounds: {
      options: {
        ebony: { name: 'Atelier Ebony', value: '#131210' },
        stage: { name: 'Concert Stage', value: '#0d0c0a' },
        walnut: { name: 'Walnut Well', value: '#1b1916' },
      },
    },
    initialGlobals: {
      backgrounds: { value: 'ebony' },
    },
    options: {
      storySort: {
        order: ['Foundations', 'Atoms', 'Molecules', 'Organisms', 'Templates'],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
