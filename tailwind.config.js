/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "lingua-purple": "#6c4ef5",
        "lingua-deep-purple": "#5b3bf6",
        "lingua-blue": "#4d88ff",
        "lingua-green": "#21c16b",
        success: "#21c16b",
        warning: "#ffcb00",
        streak: "#ff8a00",
        error: "#ff4d4f",
        info: "#4d88ff",
        "text-primary": "#001328",
        "text-secondary": "#6b7280",
        border: "#e5e7eb",
        surface: "#f6f7fb",
        background: "#ffffff",
      },
      fontFamily: {
        poppins: ["Poppins-Regular"],
        "poppins-medium": ["Poppins-Medium"],
        "poppins-semibold": ["Poppins-SemiBold"],
        "poppins-bold": ["Poppins-Bold"],
      },
    },
  },
  plugins: [],
};
