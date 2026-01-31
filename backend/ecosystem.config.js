module.exports = { 
    apps: [{ name: "backend-app", script: "server.js", instances: "max", exec_mode: "cluster", env: { NODE_ENV: "development", PORT: 5000 } }] };