import {
  createSystem,
  defaultConfig,
  defineConfig,
} from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
     fonts: {
  heading: {
    value: "'Urbanist', sans-serif",
  },
  body: {
    value: "'Nunito Sans', sans-serif",
  },
},
      colors: {
        brand: {
          50: { value: "#F6F4EB" },
          100: { value: "#E8F2F8" },
          200: { value: "#D4E8F4" },
          300: { value: "#91C8E4" },
          400: { value: "#749BC2" },
          500: { value: "#4682A9" },
          600: { value: "#3D7397" },
          700: { value: "#335F7C" },
          800: { value: "#294C62" },
          900: { value: "#1E3948" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);