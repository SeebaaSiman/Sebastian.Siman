import { useSyncExternalStore } from "react";

// "desktop" si hay un puntero que puede hacer hover (mouse o trackpad), aunque la pantalla sea táctil.
const QUERY = "(hover: hover) and (pointer: fine)";

const subscribe = (onChange) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getSnapshot = () => (window.matchMedia(QUERY).matches ? "desktop" : "touch");

const useDeviceType = () => useSyncExternalStore(subscribe, getSnapshot);

export default useDeviceType;
