import { useState, useEffect } from "react";

export const useWindowDimensions = () => {
  const [orientation, setOrientation] = useState(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    if (height > width) return "esVertical";
    if (width > height) return "esHorizontal";
    return "esCuadrado";
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (height > width) {
        setOrientation("esVertical");
      } else if (width > height) {
        setOrientation("esHorizontal");
      } else {
        setOrientation("esCuadrado");
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return orientation;
};
