# Japan Beauty Studio

A polished Node.js frontend project about Japanese beauty, skincare rituals, and premium studio booking. The project uses only Node.js built-in modules, so there are no npm dependencies to install.

## Project Structure

```text
japan-beauty/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── styles.css
    └── script.js
```

## Requirements for Rocky Linux

- Rocky Linux 8 or 9
- Node.js 18 or newer
- npm, usually installed with Node.js

## Install Node.js on Rocky Linux

Use the NodeSource repository:

```bash
sudo dnf install -y curl
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo dnf install -y nodejs
```

Check the installed versions:

```bash
node -v
npm -v
```

## Run the Project

From the project folder:

```bash
npm start
```

Open this URL in your browser:

```text
http://localhost:3000
```

## Use a Different Port

```bash
PORT=8080 npm start
```

Then open:

```text
http://localhost:8080
```

## Run on a Rocky Linux Server

If the app is running on a remote server, allow the port through the firewall:

```bash
sudo firewall-cmd --add-port=3000/tcp --permanent
sudo firewall-cmd --reload
```

Then open:

```text
http://YOUR_SERVER_IP:3000
```

## Stop the Project

Press `Ctrl + C` in the terminal where the server is running.
