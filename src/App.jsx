import React from 'react';
import { usePathname } from './navigation';
import { getPage } from './routes';

// Swaps the page when the URL changes, without a full page load
const App = () => {
  const Page = getPage(usePathname());
  return <Page />;
};

export default App;
