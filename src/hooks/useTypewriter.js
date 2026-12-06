import { useEffect, useState } from 'react';

// Same timing/state-machine as the original script:
// starts after 2200ms, types at 90ms/char, holds 2000ms, deletes at 50ms/char, pauses 400ms, next role.
export default function useTypewriter(roles) {
  const [text, setText] = useState('');

  useEffect(() => {
    let ri = 0;
    let ci = 0;
    let del = false;
    let timer;

    function type() {
      const c = roles[ri];
      if (del) {
        setText(c.substring(0, ci--));
        if (ci < 0) {
          del = false;
          ri = (ri + 1) % roles.length;
          timer = setTimeout(type, 400);
          return;
        }
      } else {
        setText(c.substring(0, ci++));
        if (ci > c.length) {
          del = true;
          timer = setTimeout(type, 2000);
          return;
        }
      }
      timer = setTimeout(type, del ? 50 : 90);
    }

    timer = setTimeout(type, 2200);
    return () => clearTimeout(timer);
  }, [roles]);

  return text;
}
