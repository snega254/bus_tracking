/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                sidebar: '#0b2955', // dark blue
                primary: '#2563eb', // bright blue
                success: '#16a34a', // green
                warning: '#facc15', // yellow
                background: '#f8fafc', // very light grey
            }
        },
    },
    plugins: [],
}
