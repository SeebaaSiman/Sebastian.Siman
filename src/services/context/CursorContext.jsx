import { createContext, useMemo, useState } from "react";

// Separado en dos para que los componentes que solo usan las funciones no se re-rendericen
// en cada hover. El estado lo lee solo CustomCursor.
export const CursorContext = createContext({
  setSize: () => {},
  handleCursorNotSize: () => {},
  handleCursorSmall: () => {},
  handleCursorMedium: () => {},
  handleCursorRegular: () => {},
  handleCursorXs: () => {},
  setGoo: () => {},
});

export const CursorStateContext = createContext({ size: "small", goo: false });

export const CursorProvider = ({ children }) => {
  const [size, setSize] = useState("small");
  const [goo, setGoo] = useState(false);

  const actions = useMemo(
    () => ({
      setSize,
      setGoo,
      handleCursorNotSize: () => setSize("not-size"),
      handleCursorSmall: () => setSize("small"),
      handleCursorMedium: () => setSize("medium"),
      handleCursorRegular: () => setSize("regular"),
      handleCursorXs: () => setSize("xs"),
    }),
    [],
  );
  const state = useMemo(() => ({ size, goo }), [size, goo]);

  return (
    <CursorContext.Provider value={actions}>
      <CursorStateContext.Provider value={state}>{children}</CursorStateContext.Provider>
    </CursorContext.Provider>
  );
};
