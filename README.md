# Node Systemd Demo (EP01)

## Overview

This project demonstrates how to run a Node.js application as a Linux systemd service instead of starting it manually.

Instead of using:

```bash
node server.js
```

the application is managed by systemd, allowing automatic restart, centralized logging, and production-style process management.

---

## Concepts Learned

- Linux Processes
- PID (Process ID)
- systemd
- .service files
- journalctl
- Environment Variables
- Restart Policies
- Linux Services

---

## Project Structure

```
node-system-demo/
├── server.js
├── hello.service
├── README.md
├── errors.md
└── screenshots/
```

---

## How to Run

Clone the repository.

```bash
git clone https://github.com/shoaib-mehsud/node-system-demo
cd node-system-demo
```

Copy the service file.

```bash
sudo cp hello.service /etc/systemd/system/
```

Reload systemd.

```bash
sudo systemctl daemon-reload
```

Start the service.

```bash
sudo systemctl start hello
```

For configureing it to start automatically at boot

```bash
sudo systemctl enable hello
```

Check its status.

```bash
systemctl status hello
```

View logs.

```bash
journalctl -u hello
```

---

## What this demonstrates

- Running a Node.js application as a Linux service
- Managing the application using systemctl
- Viewing logs using journalctl
- Automatic restart upon crash using Restart=always
- Passing environment variables through systemd
- Using absolute paths in ExecStart

---
