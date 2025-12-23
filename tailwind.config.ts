import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                holiday: {
                    red: "#EFA9A9",
                    green: "#6EA98B",
                    gold: "#E9D27C",
                    midnight: "#1E2330",
                },
            },
            fontFamily: {
                sans: ["var(--font-geist-sans)", "sans-serif"],
                serif: ["var(--font-geist-mono)", "serif"],
            },
        },
    },
    plugins: [],
};
export default config;
