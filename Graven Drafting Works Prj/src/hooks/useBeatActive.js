import { useEffect, useRef, useState } from 'react';

export function useBeatActive(progress, start, end) {
  const active = progress >= start && progress <= end;
  const [playKey, setPlayKey] = useState(0);
  const wasActive = useRef(false);

  useEffect(() => {
    if (active && !wasActive.current) {
      setPlayKey((key) => key + 1);
    }
    wasActive.current = active;
  }, [active]);

  return { active, playKey };
}
