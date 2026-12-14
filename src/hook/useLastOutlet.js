import { useCallback, useReducer, useRef } from "react";
import { useOutlet } from "react-router";

// Mantiene el último outlet mientras se anima la salida; clear() lo suelta al terminar.
// Se guarda en un ref durante el render: con estado sería un loop infinito y con un efecto llegaría tarde.
export const useLastOutlet = () => {
  const outlet = useOutlet();
  const lastOutlet = useRef(null);
  const [, rerender] = useReducer((n) => n + 1, 0);

  // eslint-disable-next-line react-hooks/refs -- ver arriba
  if (outlet) lastOutlet.current = outlet;

  const clear = useCallback(() => {
    if (!lastOutlet.current) return;
    lastOutlet.current = null;
    rerender();
  }, []);

  // eslint-disable-next-line react-hooks/refs -- ver arriba
  return { outlet, shown: outlet ?? lastOutlet.current, clear };
};
