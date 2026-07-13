## Error 001 — EADDRINUSE


## Situation: using "node server.js" the program were in running state, then i started the same program using systemd

## Error: listen EADDRINUSE: address already in use :::3001

## Reason: Because another Node process was already listening on port 3001.

## Fix: Stopped the manually started process, then started the service again