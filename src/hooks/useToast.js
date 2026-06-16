import { useState, useRef, useCallback } from 'react';

export default function useToast() {
  const [toast, setToast] = useState({ msg: '', visible: false });
  const timer = useRef(null);

  const showToast = useCallback((msg) => {
    clearTimeout(timer.current);
    setToast({ msg, visible: true });
    timer.current = setTimeout(
      () => setToast(s => ({ ...s, visible: false })),
      3000
    );
  }, []);

  return { toast, showToast };
}
