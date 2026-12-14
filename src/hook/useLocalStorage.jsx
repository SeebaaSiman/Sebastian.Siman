import { useEffect, useState } from "react";

const read = (key, initialValue) => {
  try {
    const item = window.localStorage.getItem(key);
    if (item !== null) return JSON.parse(item);
  } catch (error) {
    console.error("Error al acceder a localStorage", error);
  }
  return initialValue instanceof Function ? initialValue() : initialValue;
};

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => read(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Error al guardar en localStorage", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
