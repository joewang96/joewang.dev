import React from 'react';
import { navigate } from '../navigation';

// Use for links between pages on this site. Use a plain <a> for external links.
const Link = ({ href, ...rest }) => (
  <a
    {...rest}
    href={href}
    onClick={(event) => {
      // Let the browser handle "open in new tab" and similar clicks
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      navigate(href);
    }}
  />
);

export default Link;
