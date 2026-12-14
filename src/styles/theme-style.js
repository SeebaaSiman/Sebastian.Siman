const sharedStyles = {
  cardShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
  transition: "all 0.4s cubic-bezier(0.18, 0.89, 0.35, 1.15)",
};

const lightTheme = {
  ...sharedStyles,
  body: "#e0e5ec",
  split_bg: "#F5F5F5",

  text: "#111827",
  text2: "#3A3D41",
  grey: "#3A3D41",

  shadow_light: "2px 2px rgb(245, 245, 245,0.85)",
  shadow_light2: "1px 1px rgb(245, 245, 245,0.85)",
};
const darkTheme = {
  ...sharedStyles,
  body: "#000",
  split_bg: "#111827",
  grey: "#8c8e8f",
  text: "#f5f5f5",
  text2: "transparent",

  shadow_light: "2px 2px 0 rgba(0, 0, 0, 0.85)",
  shadow_light2: "1px 1px 0 rgba(0, 0, 0, 0.85)",
};

export { lightTheme, darkTheme };
