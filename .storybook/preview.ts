import type { Preview } from '@storybook/react';

import '@2e32/react-month-view/css';

import '../stories/assets/css/common.css';
import '../stories/assets/css/props.css';
import '../stories/assets/css/usage.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
