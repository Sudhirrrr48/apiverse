export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFDF5",
        ink: "#171717",
        lime: "#C7F464",
        coral: "#FF8A65",
        periwinkle: "#A9B8FF",
        sunny: "#FFD166",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        hard: "5px 5px 0px #171717",
        "hard-sm": "3px 3px 0px #171717",
        "hard-lg": "7px 7px 0px #171717",
        "hard-pressed": "2px 2px 0px #171717",
      },
      borderWidth: {
        3: "3px",
      },
    },
  },
  plugins: [],
}
