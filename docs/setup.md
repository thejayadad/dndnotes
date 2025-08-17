
## SETUP
- create the app
- update package.json
- homepage
- tailwindcss
- launch app


-- package.json--
```
"packageManager": "npm@10.5.2",
  "overrides": {
    "react": "$react",
    "react-dom": "$react-dom",
    "next": "$next"
  },
```


-- global.css--
```
body,
html,
:root,
.app{
  height: 100%;
  width: 100%;
  overflow-x: hidden;
  @apply text-sm;
}
```