Natural Coffee - scroll website (React + Framer Motion + three.js + Lenis)
Run from a local server (videos load with fetch, which needs http, not file://):
  cd natural-coffee
  python3 -m http.server 8000      then open http://localhost:8000
Files: index.html, css/style.css, js/app.js (compiled), src/app.jsx (editable source), js/vendor (libraries), media (videos and posters).
Edit src/app.jsx, then recompile:  npx esbuild src/app.jsx --minify --jsx=transform --jsx-factory=React.createElement --jsx-fragment=React.Fragment --outfile=js/app.js
Contact buttons: set your phone / WhatsApp in the CONTACT line at the top of src/app.jsx (or js/app.js).
Sound starts after the visitor's first click, tap or key press (browser rule). All sound is generated in code.
Fonts (Instrument Serif, Hanken Grotesk) load from Google Fonts.
