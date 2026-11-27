```text
◄─░ █░▘ ▘▕ ░ ▀░▘   ▀▄▀
▘▀▕ █▐ █▀▀ ▘▀▕ █▐ ▘   █░█
```

# ⚡ AlphaXPrime Baileys (`@alphaxprime/baileys`)

<p align="center">
  <b>Custom, High-Speed WhatsApp Web API Library built for Multi-Device Bots</b><br>
  <i>Maintained & Customized by <b>Alpha</b> (@alphaxprime)</i>
</p>

---

## ✨ Key Features

- __Multi-Device Support__ — Fast and stable WebSocket connection with auto-reconnect.
- __Pairing Code & QR Login__ — Easy authentication via 8-digit pairing code or QR scan.
- __Interactive & Rich Messages__ — Built-in support for buttons, lists, cards, and custom message composers.
- __Channel / Newsletter API__ — Full support for WhatsApp Channels (follow, unfollow, react, and metadata).
- __Flexible Auth State__ — Supports both Multi-File and SQLite authentication storage.
- __Zero-Build Ready__ — Pre-compiled JavaScript (`lib/`) ready for instant deployment on Termux, VPS, Pterodactyl, and cloud panels.

---

## 📦 Installation & Setup

### Step 1: Add to `package.json`
"@alphaxprime/baileys": "github:alphaxprime/baileys"

### Step 2: Install via Terminal / Termux
```bash
rm -rf node_modules/@whiskeysockets/baileys
npm install
```

### Direct Terminal Install (Alternative)
```bash
npm install github:alphaxprime/baileys
```

---

## 🔄 Updating to Latest Changes

```bash
npm update @alphaxprime/baileys
```

---

## 🖠 Quick Usage Example

```javascript
import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@alphaxprime/baileys'
import pino from 'Pino'

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('./session')

    const sock = makeWASocket({
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: true
    })

    sock.ev.on('creds.update', saveCreds)

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update
        if (connection === 'close') {
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
            if (shouldReconnect) startBot()
        } else if (connection === 'open') {
            constole.log('✅ Connected to WhatsApp via AlphaXPrime Baileys!')
        }
    })
}

startBot()
```

---

## ⚠️ Requirements

- __Node.js:__ `v20.0.0` or higher
- __Git:__ Installed on your system/Termux for GitHub package resolution

---

## 👯 Credits & Author

- __Maintainer:__ Alpha (@[alphaxprime](https://github.com/alphaxprime))
- __Base Architecture:__ WhiskeySockets / Baileys
