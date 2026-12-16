---
lang: en-US
title: "Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js"
description: "Article(s) > Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js"
icon: fa-brands fa-node
category:
  - Node.js
  - Nest.js
  - DevOps
  - Security
  - JWT
  - Data Science
  - Redis
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - node
  - nodejs
  - node-js
  - nest
  - nestjs
  - nest-js
  - devops
  - sec
  - security
  - jwt
  - json-web-token
  - data-science
  - redis
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js"
    - property: og:description
      content: "Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/socket-io-handbook-build-scalable-real-time-systems-with-node-js/
prev: /programming/js-nest/articles/README.md
date: 2026-12-19
isOriginal: false
author:
  - name: Abanoub Kerols
    url: https://freecodecamp.org/news/author/Abanoubkerols/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/a78d4e81-5e23-4793-be3f-6b31a0a28ee7.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Nest.js > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js-nest/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "JWT > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/security-jwt/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Redis > Article(s)",
  "desc": "Article(s)",
  "link": "/data-science/redis/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js"
  desc="Modern apps aren't limited to the traditional request-response model anymore. Users expect updates to appear right away, without refreshing the page or asking the server over and over again for new da"
  url="https://freecodecamp.org/news/socket-io-handbook-build-scalable-real-time-systems-with-node-js"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/a78d4e81-5e23-4793-be3f-6b31a0a28ee7.png"/>

Modern apps aren't limited to the traditional request-response model anymore. Users expect updates to appear right away, without refreshing the page or asking the server over and over again for new data.

Think about chat applications, live notifications, order and delivery tracking, multiplayer games, collaborative editors, and monitoring dashboards. They all share a key requirement: real-time communication between clients and servers.

Traditional HTTP APIs are really good at retrieving and submitting data, but they're not always the best fit when the server needs to tell clients about a new event right away. This is where WebSocket and Socket.IO become useful.

In this handbook, you'll go from the fundamentals of Socket.IO to a production-oriented architecture. We'll use a real-time messaging system as the main example.

---

## Table of Contents

- [Understanding Real-Time Communication](#heading-understanding-real-time-communication)
- [What Is Socket.IO](#heading-what-is-socketio)
- [The Libraries We Will Use](#heading-the-libraries-we-will-use)
- [Building Your First Application](#heading-building-your-first-application)
- [Understanding Events](#heading-understanding-events)
- [How Broadcasting Works](#heading-how-broadcasting-works)
- [Acknowledgements and Timeouts](#heading-acknowledgements-and-timeouts)
- [Organizing Connections with Rooms](#heading-organizing-connections-with-rooms)
- [Namespaces and Rooms Compared](#heading-namespaces-and-rooms-compared)
- [Authentication and Authorization](#heading-authentication-and-authorization)
- [Preventing Unauthorized Access to Resources](#heading-preventing-unauthorized-access-to-resources)
- [Token Expiration During an Active Connection](#heading-token-expiration-during-an-active-connection)
- [Managing Multiple Devices](#heading-managing-multiple-devices)
- [Connection Lifecycle and Reconnection](#heading-connection-lifecycle-and-reconnection)
- [Connection Recovery and Message Persistence](#heading-connection-recovery-and-message-persistence)
- [Message Delivery Guarantees](#heading-message-delivery-guarantees)
- [Preventing Duplicate Messages with Idempotency](#heading-preventing-duplicate-messages-with-idempotency)
- [Volatile Events](#heading-volatile-events)
- [Horizontal Scaling](#heading-horizontal-scaling)
- [Using the Redis Adapter](#heading-using-the-redis-adapter)
- [Load Balancers and Sticky Sessions](#heading-load-balancers-and-sticky-sessions)
- [Redis Pub/Sub and Redis Streams](#heading-redis-pubsub-and-redis-streams)
- [Designing the Production Architecture](#heading-designing-the-production-architecture)
- [Using Socket.IO with NestJS](#heading-using-socketio-with-nestjs)
- [Production Security Checklist](#heading-production-security-checklist)
- [Final Design Principles](#heading-final-design-principles)

::: note Prerequisites

To follow along, you should have:

- Basic knowledge of JavaScript, including `async`/`await`.
- Basic experience with Node.js, npm, and HTTP APIs.
- A currently supported LTS version of Node.js.
- Docker, only for the Redis section.
- Basic TypeScript knowledge, only for the NestJS section.

:::

---

## Understanding Real-Time Communication

### The Problem with Traditional HTTP

Imagine that Abanoub sends a chat message to Shady. We want Shady to see it immediately without refreshing the page.

With traditional HTTP, the client sends a request and the server returns a response:

```http
GET /api/messages
```

The server returns the messages that exist when it processes the request. If Abanoub sends a new message five seconds later, Shady's browser won't know about it until it asks again.

One possible solution is **polling**, which means sending requests at regular intervals:

```js
setInterval(async () => {
  const response = await fetch("/api/messages");
  const messages = await response.json();
  console.log(messages);
}, 3000);
```

This works, but it has problems:

1. Many requests are sent even when there's no new data.
2. Updates are delayed until the next interval.
3. The server does unnecessary work.
4. Scaling becomes more expensive as the number of clients grows.

For example, 10,000 clients polling every three seconds generate about 3,333 requests per second.

### What Is WebSocket?

WebSocket is a protocol that provides a persistent, full-duplex channel between a client and a server. Full-duplex means both sides can send data at any time, independently of each other.

A WebSocket connection starts as an HTTP request that asks the server to upgrade the connection. After the upgrade, the server can send data without waiting for a new client request.

```plaintext
Client  ◄────── one persistent connection ──────►  Server
        both sides can send and receive at any time
```

| Feature | HTTP | WebSocket |
| --- | --- | --- |
| Communication | Request/response | Full-duplex |
| Server-initiated updates | Requires another mechanism | Built in |
| Connection | Organized around requests | Persistent |
| Typical usage | REST APIs | Chat and real-time events |
| Overhead | Headers repeated with each request | Low after the connection opens |

HTTP can reuse the same underlying connection for several requests. That still doesn't let a server send a new response for a request that has already completed.

---

## What Is Socket.IO?

[<VPIcon icon="fas fa-globe"/>Socket.IO](http://socket.IO) is a library for real-time, event-based communication between clients and servers. On top of its transports, it provides:

- Named events
- Automatic reconnection
- Acknowledgements
- Rooms and namespaces
- Broadcasting
- Connection state recovery

Socket.IO is **not** the same thing as WebSocket. It has its own protocol on top of the transport, so a plain WebSocket client can't talk to a Socket.IO server, and vice versa.

Socket.IO can use WebSocket or HTTP long-polling. With long-polling, the client keeps an HTTP request open until the server has something to send, then opens another one.

By default, the JavaScript client starts with long-polling and then upgrades to WebSocket when possible. This will be important later, when we discuss load balancers.

A simplified message flow looks like this:

```plaintext
Client A
   │  chat:send
   ▼
Socket.IO Server ── authentication, authorization, validation
   │
   ▼
Database ── save the message
   │
   ▼
Socket.IO Server
   │  chat:new
   ▼
Client B
```

So what's going on here is that the server checks the incoming message, saves it, and only then sends it to the recipient.

Socket.IO handles communication, **not** permanent storage. If the server restarts, messages that were never saved to a database are gone.

---

## The Libraries We Will Use

Below is every package in this article, what it is, and why we need it. You don't need to install them all now. Each section tells you when you need each one.

| Package | What it is | Why we use it |
| --- | --- | --- |
| `express` | A minimal web framework for Node.js | Serves our static files and any HTTP routes |
| `socket.io` | The Socket.IO **server** library | Accepts connections, handles events and rooms |
| `socket.io-client` | The Socket.IO **client** library | Connects from Angular, React, or another Node.js app |
| `dotenv` | Loads variables from a `.env` file into `process.env` | Keeps secrets and settings out of the source code |
| `jsonwebtoken` | Creates and verifies JSON Web Tokens (JWT) | Identifies the user who is connecting |
| `nodemon` | A development tool that watches files | Restarts the server after you save a change |
| `redis` | The official Redis client for Node.js (node-redis) | Connects our servers to Redis |
| `@socket.io/redis-adapter` | The official Redis adapter for Socket.IO | Delivers broadcasts across several server instances |
| `mongodb` | The official MongoDB driver (used in one snippet) | Stores messages and enforces unique message IDs |
| `@nestjs/cli` | The NestJS command-line tool | Creates projects and generates files |
| `@nestjs/websockets` | NestJS WebSocket building blocks | Provides gateways and decorators such as `@SubscribeMessage()` |
| `@nestjs/platform-socket.io` | The Socket.IO adapter for NestJS | Makes NestJS gateways run on Socket.IO |
| `@nestjs/jwt` | The NestJS JWT module | Provides an injectable `JwtService` |
| `class-validator` | Decorator-based validation rules | Rejects invalid payloads |
| `class-transformer` | Converts plain objects into class instances | Lets `ValidationPipe` validate incoming objects against a DTO class |

Modules such as `node:http` and `node:crypto` are built into Node.js, so there's nothing to install. Redis and Nginx are separate servers, not npm packages.

---

## Building Your First Application

### Setting Up the Project

```sh
mkdir socketio-course
cd socketio-course
npm init -y
npm install express socket.io dotenv jsonwebtoken
npm install -D nodemon
```

What these commands install:

- `express` serves the web page.
- `socket.io` runs the real-time server.
- `dotenv` and `jsonwebtoken` are used later for configuration and authentication.
- `nodemon` is installed with `-D`, which marks it as a development dependency that production doesn't need.

Recent Node.js versions also offer `node --watch`, which can replace `nodemon` in simple projects.

The initial structure is:

```sh title="file structure"
socketio-course/
├── public/
│   ├── index.html
│   └── client.js
├── server.js
├── package.json
└── .env
```

Add these scripts to <VPIcon icon="iconfont icon-json"/>`package.json`:

```json title="package.json"
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Creating the Server

Create <VPIcon icon="fa-brands fa-js"/>`server.js`:

```js title="server.js"
const express = require("express");
const http = require("node:http");
const { Server } = require("socket.io");

const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("disconnect", (reason) => {
    console.log("Client disconnected:", socket.id, reason);
  });
});

httpServer.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

How it works:

- `express()` creates the application that handles HTTP routes and static files.
- `http.createServer(app)` creates the HTTP server explicitly, because Socket.IO needs a server to attach to.
- `new Server(httpServer)` creates the Socket.IO server.
- The `connection` event fires each time a client connects.

Keep these two objects apart:

- `io` represents the whole Socket.IO server.
- `socket` represents **one** client connection.

`socket.id` identifies a connection, not a user in your database. It changes after a normal reconnection.

### Creating the Client

Create <VPIcon icon="fas fa-folder-open"/>`public/`<VPIcon icon="fa-brands fa-html5"/>`index.html`:

```html title="public/index.html"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Socket.IO Application</title>
</head>
<body>
  <h1>Socket.IO First Application</h1>
  <p id="status" role="status">Connecting...</p>
  <button id="pingButton" type="button">Send Ping</button>

  <script src="/socket.io/socket.io.js"></script>
  <script src="/client.js"></script>
</body>
</html>
```

The server automatically serves the browser client at <VPIcon icon="fas fa-folder-open"/>`/socket.io/`<VPIcon icon="fa-brands fa-js"/>`socket.io.js`. For a separate frontend such as Angular or React, install the client package instead:

```sh
npm i socket.io-client
```

`socket.io-client` gives your frontend the same `io()` function, bundled with your application.

Create <VPIcon icon="fas fa-folder-open"/>`public/`<VPIcon icon="fa-brands fa-html5"/>`client.js`:

```js title="public/client.js"
const socket = io();
const statusElement = document.getElementById("status");
const pingButton = document.getElementById("pingButton");

socket.on("connect", () => {
  statusElement.textContent = `Connected: ${socket.id}`;
});

socket.on("disconnect", (reason) => {
  statusElement.textContent = `Disconnected: ${reason}`;
});

pingButton.addEventListener("click", () => {
  socket.emit("ping-server", {
    message: "Hello from browser",
    sentAt: new Date().toISOString(),
  });
});

socket.on("pong-server", (data) => {
  alert(data.message);
});
```

### Sending and Receiving Your First Event

Inside the server's `connection` handler, add:

```js
socket.on("ping-server", (data) => {
  console.log("Received:", data);

  socket.emit("pong-server", {
    message: "Hello from server",
    receivedAt: new Date().toISOString(),
  });
});
```

Run `npm run dev`, open `http://localhost:3000`, and click the button. The browser sends an event, and the server answers over the same connection.

---

## Understanding Events

The two essential methods are `emit()`, which sends an event, and `on()`, which listens for one:

```js
// Sender
socket.emit("order-created", { orderId: 101, status: "pending" });

// Receiver
socket.on("order-created", (data) => {
  console.log(data.orderId);
});
```

Your application chooses the event names. A consistent convention helps:

| Event | Direction | Responsibility |
| --- | --- | --- |
| `chat:send` | Client to Server | Send a message |
| `chat:new` | Server to Client | Receive a message |
| `chat:error` | Server to Client | Report an error |
| `room:join` | Clientt to Server | Join a room |
| `room:joined` | Server to Client | Confirm joining |
| `user:typing` | Both directions | Typing notification |

The colon is only a naming convention. Some names, such as `connect`, `connect_error`, and `disconnect`, are reserved by Socket.IO.

---

## How Broadcasting Works

These three server methods differ only in **who receives the event**:

```js
// Only this connection
socket.emit("notification", { message: "Your operation succeeded" });

// Every connection in the main namespace, including the sender
io.emit("announcement", { message: "Maintenance starts soon" });

// Every connection except the sender
socket.broadcast.emit("user:joined", { message: "A new user joined" });
```

| Method | Recipients |
| :--- | :--- |
| `socket.emit()` | The current connection |
| `io.emit()` | All connections in the main namespace |
| `socket.broadcast.emit()` | All except the sender |

Broadcasting doesn't save anything, and it doesn't guarantee delivery to disconnected clients.

---

## Acknowledgements and Timeouts

Sending an event doesn't mean the operation succeeded:

```js
socket.emit("chat:send", { text: "Hello!" });
```

You don't know whether the server received it, the payload was valid, the user had permission, or the message was saved.

An **acknowledgement** is a callback that the server calls to send a result back to the sender.

### Implementing an Acknowledgement

Server:

```js
socket.on("chat:send", async (payload, callback) => {
  // The client controls the arguments, so never assume callback is a function.
  const reply = typeof callback === "function" ? callback : () => {};

  try {
    console.log("Received:", payload.text);
    reply({ ok: true });
  } catch (error) {
    reply({ ok: false, error: "MESSAGE_FAILED" });
  }
});
```

Client:

```js
socket.emit("chat:send", { text: "Hello!" }, (response) => {
  console.log(response);
});
```

Many examples use `callback?.()`. That only protects you when the argument is missing. If a client sends a string in that position, calling it throws an error, which can crash the process in an `async` handler. The `reply` helper avoids this. Apply the same idea to every handler that accepts an acknowledgement.

### Acknowledging After Saving

The previous example only confirms that the server reached the callback. It's better to report success **after** the data is saved:

```js
socket.on("chat:send", async (payload, callback) => {
  const reply = typeof callback === "function" ? callback : () => {};

  try {
    const savedMessage = await saveMessage(payload); // your database function
    reply({ ok: true, messageId: savedMessage.id });
  } catch (error) {
    reply({ ok: false, error: "MESSAGE_SAVE_FAILED" });
  }
});
```

### Adding a Timeout

The client shouldn't wait forever:

```js
socket.timeout(5000).emit("chat:send", { text: "Hello!" }, (error, response) => {
  if (error) {
    console.log("Acknowledgement timeout");
    return;
  }
  if (!response.ok) {
    console.log("Operation failed");
    return;
  }
  console.log("Message saved:", response.messageId);
});
```

**Note that a timeout doesn't mean the operation failed.** The server may have saved the message while the acknowledgement was lost. If the client retries, you can get duplicates. We'll solve this with idempotency later.

---

## Organizing Connections with Rooms

Sending every event with `io.emit()` would expose private messages to unrelated users. A **room** is a named, server-side group of connections.

```plaintext
            Socket.IO Server
           ┌───────┴────────┐
   conversation:123     developers
     Abanoub , Shady      John, Sara
```

A socket can join several rooms. Rooms exist only in server memory. They aren't database records, and the client can't list or join them by itself.

### Joining, Sending, and Leaving

```js
// Join
await socket.join("developers");

// Send to everyone in the room, including the sender if it is a member
io.to("developers").emit("chat:new", { text: "Welcome developers!" });

// Send to everyone in the room except this socket
socket.to("developers").emit("chat:new", { text: "A new message arrived" });

// Leave
socket.leave("developers");
```

When a socket disconnects, Socket.IO removes it from all its rooms.

### Building a Simple Room Chat

```js
io.on("connection", (socket) => {
  socket.on("room:join", async (roomId, callback) => {
    const reply = typeof callback === "function" ? callback : () => {};

    if (typeof roomId !== "string" || !/^[a-zA-Z0-9_-]{1,50}$/.test(roomId)) {
      return reply({ ok: false, error: "INVALID_ROOM_ID" });
    }

    await socket.join(roomId);
    reply({ ok: true, roomId });
  });

  socket.on("chat:send", (payload, callback) => {
    const reply = typeof callback === "function" ? callback : () => {};

    if (
      !payload ||
      typeof payload.roomId !== "string" ||
      typeof payload.text !== "string" ||
      !payload.text.trim() ||
      payload.text.length > 1000
    ) {
      return reply({ ok: false, error: "INVALID_MESSAGE" });
    }

    io.to(payload.roomId).emit("chat:new", {
      roomId: payload.roomId,
      text: payload.text.trim(),
      sentAt: new Date().toISOString(),
    });

    reply({ ok: true });
  });
});
```

**This is an educational example, not production code.** Anyone can join any room and send to any room. We'll fix that in the next sections.

---

## Namespaces and Rooms Compared

**Rooms** group connections inside a namespace, for example `conversation:123` or `user:123`.

**Namespaces** split your application into separate communication areas, each with its own handlers and middleware, for example `/`, `/admin`, or `/orders`. Several namespaces can share one underlying connection.

```js
// Server
const adminNamespace = io.of("/admin");

adminNamespace.on("connection", (socket) => {
  socket.emit("admin:welcome", { message: "Welcome to the admin area" });
});

// Client
const adminSocket = io("/admin");
adminSocket.on("admin:welcome", (data) => console.log(data.message));
```

| Feature | Room | Namespace |
| --- | --- | --- |
| Purpose | Group connections | Separate areas of the application |
| Example | `conversation:123` | `/admin` |
| Who decides membership | The server, with `socket.join()` | The client connects with `io("/admin")`, and the server can reject it |
| Typical usage | Private and group chats | Chat, admin, orders |

A namespace called `/admin` is **not** secure just because of its name.

---

## Authentication and Authorization

Suppose Abanoub and Shady share a private conversation and John is not a member. If John can send this and the server accepts it, you have a serious security hole:

```js
socket.emit("conversation:join", "conversation-123");
```

- **Authentication** answers "Who are you?" Is the token valid, trusted, and not expired?
- **Authorization** answers "What are you allowed to do?" Is this user a member of this conversation?

An authenticated user is not automatically authorized.

### Sending the Token

A **JWT** (JSON Web Token) is a signed string that carries claims, such as the user ID and an expiration time. Your HTTP login API normally issues it. The client sends it in the `auth` option:

```js
const socket = io("http://localhost:3000", {
  auth: { token: accessToken },
});
```

Don't put tokens in the query string, because URLs often end up in logs. The JWT payload is signed, not encrypted, so never put secrets inside it.

### Creating the Authentication Middleware

We already installed `jsonwebtoken`. Create `middleware/socket-auth.middleware.js`:

```js title="middleware/socket-auth.middleware.js"
const jwt = require("jsonwebtoken");

function socketAuthMiddleware(socket, next) {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("AUTHENTICATION_REQUIRED"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    // Require the claims that the rest of the application depends on.
    if (!decoded.sub || !decoded.exp) {
      return next(new Error("INVALID_OR_EXPIRED_TOKEN"));
    }

    socket.data.user = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
    };
    socket.data.tokenExpiresAt = decoded.exp * 1000; // seconds to milliseconds

    next();
  } catch (error) {
    next(new Error("INVALID_OR_EXPIRED_TOKEN"));
  }
}

module.exports = socketAuthMiddleware;
```

Here are the important parts:

- `socket.handshake.auth` holds the data the client sent while connecting.
- `jwt.verify()` checks the signature and expiration. `jwt.decode()` only reads the token and **proves nothing**.
- `socket.data` stores information for this connection, so handlers never need to trust a user ID sent by the client.
- `next()` accepts the connection. `next(new Error(...))` rejects it.

### Connecting the Middleware

Create `.env`:

```env
PORT=3000
JWT_SECRET=replace_with_a_long_random_secret
```

Create `.gitignore` so that dependencies and secrets aren't committed:

```plaintext
node_modules/
.env
```

Update <VPIcon icon="fa-brands fa-js"/>`server.js`:

```js
require("dotenv").config(); // must run before reading process.env

const express = require("express");
const http = require("node:http");
const { Server } = require("socket.io");
const socketAuthMiddleware = require("./middleware/socket-auth.middleware");

const app = express();
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  // Needed only when the frontend runs on a different origin.
  cors: { origin: "http://localhost:4200" },
});

io.use(socketAuthMiddleware);
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Authenticated user:", socket.data.user.id);
});

httpServer.listen(process.env.PORT || 3000, () => {
  console.log("Server started");
});
```

The middleware runs before the `connection` event.

CORS settings apply to HTTP long-polling, but browsers don't enforce CORS on WebSocket connections. To restrict origins for both, also check the `Origin` header with the `allowRequest` option:

```js
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:4200" },
  allowRequest: (req, callback) => {
    const allowed = ["http://localhost:3000", "http://localhost:4200"];
    const origin = req.headers.origin; // may be absent on same-origin requests
    callback(null, !origin || allowed.includes(origin));
  },
});
```

Non-browser clients can fake this header, so it should never replace authentication.

### Testing with a Development Token

Your first client now gets rejected, because it sends no token. For local testing only, create `create-token.js`:

```js
require("dotenv").config();
const jwt = require("jsonwebtoken");

console.log(
  jwt.sign(
    { sub: "user-123", email: "Abanoub@example.com", role: "user" },
    process.env.JWT_SECRET,
    { algorithm: "HS256", expiresIn: "15m" }
  )
);
```

Run `node create-token.js`, then change the first line of <VPIcon icon="fas fa-folder-open"/>`public/`<VPIcon icon="fa-brands fa-html5"/>`client.js`:

```js title="public/client.js"
const accessToken = window.prompt("Paste your development token");
const socket = io({ auth: { token: accessToken } });

socket.on("connect_error", (error) => {
  console.log("Connection rejected:", error.message);
});
```

When a middleware rejects a connection, the client does **not** retry automatically. Fix the token, then call `socket.connect()`. You can check `socket.active`: it's `false` when no automatic retry will happen.

### Protecting Other Namespaces

`io.use()` protects only the main namespace. Add middleware to every other namespace:

```js
const adminNamespace = io.of("/admin");

adminNamespace.use(socketAuthMiddleware);
adminNamespace.use((socket, next) => {
  if (socket.data.user.role !== "admin") {
    return next(new Error("FORBIDDEN"));
  }
  next();
});
```

---

## Preventing Unauthorized Access to Resources

This handler lets any user join any conversation by guessing its ID:

```js
socket.on("conversation:join", async (id) => {
  await socket.join(id);
});
```

This is known as an **Insecure Direct Object Reference (IDOR)**, a form of broken object-level authorization. Hiding IDs isn't the solution. Instead you should check access on the server.

### Creating a Conversation Service

Create <VPIcon icon="fas fa-folder-open"/>`services/`<VPIcon icon="fa-brands fa-js"/>`conversation.service.js`. It uses in-memory data for learning:

```js title="services/conversation.service.js"
const conversations = [
  { id: "conversation-123", members: ["user-123", "user-456"] },
];

async function isConversationMember(userId, conversationId) {
  const conversation = conversations.find((item) => item.id === conversationId);
  return Boolean(conversation?.members.includes(userId));
}

module.exports = { isConversationMember };
```

In production, replace it with a database query.

### Joining a Conversation Securely

```js
const { isConversationMember } = require("./services/conversation.service");

io.on("connection", (socket) => {
  socket.on("conversation:join", async (conversationId, callback) => {
    const reply = typeof callback === "function" ? callback : () => {};

    try {
      if (typeof conversationId !== "string" || !conversationId.trim()) {
        return reply({ ok: false, error: "INVALID_CONVERSATION_ID" });
      }

      const allowed = await isConversationMember(socket.data.user.id, conversationId);
      if (!allowed) {
        return reply({ ok: false, error: "ACCESS_DENIED" });
      }

      await socket.join(`conversation:${conversationId}`);
      reply({ ok: true, conversationId });
    } catch (error) {
      reply({ ok: false, error: "INTERNAL_SERVER_ERROR" });
    }
  });
});
```

The `conversation:` prefix keeps room names organized and prevents collisions with other room types.

### Authorizing Every Message

Joining a room isn't enough, because a user can lose membership afterwards. Check again on every sensitive operation. Place this inside the `connection` handler, and import `crypto` at the top of the file:

```js
const crypto = require("node:crypto");

socket.on("chat:send", async (payload, callback) => {
  const reply = typeof callback === "function" ? callback : () => {};

  try {
    if (
      !payload ||
      typeof payload.conversationId !== "string" ||
      typeof payload.text !== "string"
    ) {
      return reply({ ok: false, error: "INVALID_PAYLOAD" });
    }

    const text = payload.text.trim();
    if (!text || text.length > 1000) {
      return reply({ ok: false, error: "INVALID_MESSAGE" });
    }

    const userId = socket.data.user.id;
    const allowed = await isConversationMember(userId, payload.conversationId);
    if (!allowed) {
      return reply({ ok: false, error: "ACCESS_DENIED" });
    }

    const message = {
      id: crypto.randomUUID(),
      conversationId: payload.conversationId,
      senderId: userId, // from the verified token, never from the payload
      text,
      createdAt: new Date().toISOString(),
    };

    // In production, save the message here, before broadcasting it.
    io.to(`conversation:${payload.conversationId}`).emit("chat:new", message);
    reply({ ok: true, message });
  } catch (error) {
    reply({ ok: false, error: "MESSAGE_SEND_FAILED" });
  }
});
```

**Never trust identity or permissions supplied by the client.**

---

## Token Expiration During an Active Connection

A token can expire while the connection stays open:

1. Abanoub connects with a valid token.
2. The server authenticates him.
3. The token expires 15 minutes later.
4. The connection is still open.

Socket.IO does **not** re-check the token on each event, because the middleware runs only when connecting. Check the stored expiration in protected handlers:

```js
function isTokenValid(socket) {
  return Date.now() < socket.data.tokenExpiresAt;
}

// At the start of each protected handler:
if (!isTokenValid(socket)) {
  return reply({ ok: false, error: "TOKEN_EXPIRED" });
}
```

This stops an expired user from **sending**, but the socket can still **receive** broadcasts. To close that gap, disconnect it when the token expires:

```js
io.on("connection", (socket) => {
  const timer = setTimeout(
    () => socket.disconnect(true),
    socket.data.tokenExpiresAt - Date.now()
  );

  socket.on("disconnect", () => clearTimeout(timer));
});
```

### Refreshing the Connection

The client gets a new access token through a secure HTTP refresh flow, then reconnects with it:

```js
socket.auth = { token: newAccessToken };
socket.disconnect().connect();
```

This creates a new handshake, so the middleware runs again. After a server-initiated disconnect (reason `io server disconnect`), the client doesn't reconnect by itself, so you'll need to call `connect()`.

In browsers, protect refresh tokens with `HttpOnly`, `Secure` cookies, and suitable CSRF protection. Never send them with Socket.IO events.

---

## Managing Multiple Devices

A user may be connected from a desktop, a phone, and a tablet. Each device has its own socket, but all belong to the same user. Put them in a personal room:

```js
io.on("connection", async (socket) => {
  await socket.join(`user:${socket.data.user.id}`);
});

// Reaches every active device of this user
io.to("user:user-123").emit("notification:new", {
  title: "New Message",
  body: "You have received a new message",
});
```

| Room | Purpose |
| --- | --- |
| `user:user-123` | All active connections of one user |
| `conversation:conversation-123` | Connections taking part in a conversation |

When a user is removed from a conversation, also remove their active sockets from its room:

```js
io.in(`user:${userId}`).socketsLeave(`conversation:${conversationId}`);
```

You should still check authorization on sensitive operations.

---

## Connection Lifecycle and Reconnection

Connections drop because of network problems, closed browsers, server restarts, network switching, or infrastructure failures.

```plaintext
Connected → Disconnected → Reconnecting ─┬─ success → Connected
                                         └─ attempts exhausted → Failed
```

| Event | Meaning | Listen on |
| --- | --- | --- |
| `connect` | Connection succeeded, also after reconnecting | `socket` |
| `disconnect` | Connection lost | `socket` |
| `connect_error` | A connection attempt failed | `socket` |
| `reconnect_attempt` | Trying to reconnect | `socket.io` |
| `reconnect` | Reconnection succeeded | `socket.io` |
| `reconnect_failed` | All attempts failed | `socket.io` |

`socket.io` here is the client's **Manager**, the object that controls the low-level connection.

```js
const socket = io("http://localhost:3000", {
  auth: { token: accessToken },
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  randomizationFactor: 0.5,
});

socket.on("connect", () => console.log("Connected:", socket.id));
socket.on("disconnect", (reason) => console.log("Disconnected:", reason));
socket.on("connect_error", (error) => console.log("Error:", error.message));

socket.io.on("reconnect_attempt", (attempt) => console.log("Attempt:", attempt));
socket.io.on("reconnect", (attempt) => console.log("Reconnected:", attempt));
socket.io.on("reconnect_failed", () => console.log("Reconnection failed"));
```

The delay grows after each failure (exponential backoff) and includes randomness (jitter). This prevents thousands of clients from reconnecting at the same moment after an outage, known as the **thundering herd** problem.

---

## Connection Recovery and Message Persistence

Reconnecting does **not** automatically restore missed messages. Separate these three concepts:

| Concept | Responsibility |
| --- | --- |
| Connection recovery | Restore a temporary connection's state |
| Event delivery | Transmit events and confirm them |
| Message persistence | Store messages permanently |

### Connection State Recovery

```js
const io = new Server(httpServer, {
  connectionStateRecovery: {
    maxDisconnectionDuration: 2 * 60 * 1000,
    skipMiddlewares: false,
  },
});

io.on("connection", (socket) => {
  console.log(socket.recovered ? "Connection recovered" : "New connection");
});
```

When recovery succeeds, `socket.id`, rooms, and `socket.data` are restored, and missed events are sent.

- `maxDisconnectionDuration` sets how long the server keeps recovery information.
- `skipMiddlewares` controls whether middleware is skipped on recovery. Keep it `false` for security-sensitive applications, so the token is checked again.

**Important:** the classic Redis Pub/Sub adapter used later in this handbook does **not** support connection state recovery. If you need both several servers and recovery, look at an adapter that supports it, such as the Redis Streams adapter or the MongoDB adapter.

Recovery can also fail, so it never replaces database persistence.

When recovery doesn't succeed, the socket gets a **new ID** and the server **forgets its rooms**. The client stops receiving messages until it joins again, so it should rejoin on every `connect`:

```js
const joinedConversations = new Set(); // remembered on the client

socket.on("connect", () => {
  for (const conversationId of joinedConversations) {
    socket.emit("conversation:join", conversationId);
  }
});
```

### Synchronizing Missed Messages

The client asks for what it missed:

```js
socket.emit(
  "conversation:sync",
  { conversationId: "conversation-123", lastMessageId: "message-100" },
  (response) => console.log(response)
);
```

The server checks permissions before returning anything:

```js
socket.on("conversation:sync", async (payload, callback) => {
  const reply = typeof callback === "function" ? callback : () => {};

  try {
    const { conversationId, lastMessageId } = payload ?? {};

    if (typeof conversationId !== "string" || typeof lastMessageId !== "string") {
      return reply({ ok: false, error: "INVALID_PAYLOAD" });
    }
    if (!(await isConversationMember(socket.data.user.id, conversationId))) {
      return reply({ ok: false, error: "ACCESS_DENIED" });
    }

    // Your database function: return a limited page of newer messages.
    const messages = await getMessagesAfter(conversationId, lastMessageId, 100);
    reply({ ok: true, messages });
  } catch (error) {
    reply({ ok: false, error: "SYNC_FAILED" });
  }
});
```

To find "newer" messages you need a reliable order, such as a sequence number or a database ID that increases over time. A random UUID can't tell you which message came first.

The database is the source of truth.

---

## Message Delivery Guarantees

| Delivery model | Meaning | Loss | Duplicates |
| --- | --- | --- | --- |
| At most once | Send without retrying | Possible | Not caused by retries |
| At least once | Retry until acknowledged | Reduced | Possible |
| Exactly-once effect | Retries allowed, but the result happens once | Depends on the design | Their effect is prevented |

By default, Socket.IO delivery from server to client is **at most once**. The client does buffer events emitted while disconnected and sends them after reconnecting, but that buffer is lost if the page closes.

For client-to-server retries, Socket.IO 4.6 and later offers built-in options:

```js
const socket = io({
  auth: { token: accessToken },
  ackTimeout: 10000, // wait 10 seconds for each acknowledgement
  retries: 3,
});
```

The server must call the acknowledgement, or the client keeps retrying until the limit. Retries can create duplicates, and Socket.IO doesn't provide durable exactly-once processing. Your application must handle that.

---

## Preventing Duplicate Messages with Idempotency

Consider this sequence:

1. The client sends a message.
2. The server saves it.
3. The acknowledgement is lost.
4. The client retries.
5. The server receives the same message again.

An operation is **idempotent** when repeating it with the same operation ID creates no additional effect.

The client creates the ID once per message and reuses it for every retry:

```js
const message = {
  messageId: crypto.randomUUID(), // requires HTTPS or localhost in browsers
  conversationId: "conversation-123",
  text: "Hello",
};

socket.emit("chat:send", message, (error, response) => {
  console.log(error ?? response);
});
```

This callback receives `error` first because the socket above uses `ackTimeout`.

### A Learning Example

```js
const processedMessages = new Map();

async function createMessage(payload, userId) {
  const key = `${userId}:${payload.messageId}`;

  if (processedMessages.has(key)) {
    return processedMessages.get(key);
  }

  const message = { id: payload.messageId, senderId: userId, text: payload.text };
  // Save to the database here.
  processedMessages.set(key, message);
  return message;
}
```

This is **not** production-ready. The `Map` is lost on restart, isn't shared between servers, and two simultaneous requests can both pass the check once an `await` is added before `set()`.

### The Production Approach

Let the database enforce uniqueness. With the official MongoDB driver (`npm install mongodb`), `messages` is your collection:

```js
// Run once at startup
await messages.createIndex({ senderId: 1, messageId: 1 }, { unique: true });

async function saveMessageOnce(message) {
  try {
    await messages.insertOne(message);
    return { message, duplicate: false };
  } catch (error) {
    if (error.code !== 11000) throw error; // 11000 = duplicate key

    const existing = await messages.findOne({
      senderId: message.senderId,
      messageId: message.messageId,
    });
    return { message: existing, duplicate: true };
  }
}
```

For a duplicate, acknowledge success again so the client stops retrying. Be careful with broadcasting: if the server crashed after saving but before emitting, skipping the broadcast leaves recipients waiting until they synchronize. Either broadcast again and let clients ignore IDs they already have, or rely on synchronization. A more systematic fix is the outbox pattern, which we'll talk about later in this handbook.

---

## Volatile Events

Not every event deserves guaranteed delivery. A typing indicator that arrives ten seconds late isn't useful at all. A **volatile** event may be dropped when the connection isn't ready.

Good uses for this type of event are typing indicators, player positions, live locations, and rapidly changing dashboard values. Never use it for important messages or financial operations.

Server:

```js
socket.on("user:typing", (payload) => {
  const room = `conversation:${payload?.conversationId}`;

  // Only members that already joined the room may send to it.
  if (!socket.rooms.has(room)) return;

  socket.to(room).volatile.emit("user:typing", {
    userId: socket.data.user.id,
    conversationId: payload.conversationId,
  });
});
```

Client:

```js
let lastTypingSent = 0;

input.addEventListener("input", () => {
  // Send at most once per second instead of once per keystroke.
  if (Date.now() - lastTypingSent < 1000) return;
  lastTypingSent = Date.now();

  socket.volatile.emit("user:typing", { conversationId: "conversation-123" });
});
```

The receiving client should hide the indicator after a short timeout, such as three seconds without a new event.

---

## Horizontal Scaling

- **Vertical scaling** adds CPU or memory to one machine.
- **Horizontal scaling** runs several instances of the application.

```plaintext
              Clients
                 │
           Load Balancer
        ┌────────┼────────┐
     Server A  Server B  Server C
```

Horizontal scaling spreads connections, lets you add instances, and can improve availability. But each Socket.IO server knows only its **own** connections and rooms.

If Abanoub is connected to Server A and Shady to Server B, then `io.emit()` on Server A doesn't reach Shady. The servers need a way to communicate.

---

## Using the Redis Adapter

Redis is a fast in-memory data store. One of its features, **Pub/Sub**, lets a publisher send a message to all current subscribers. The Socket.IO Redis adapter uses it to share broadcasts between servers.

```plaintext
Server A ──► Redis Pub/Sub ──┬──► Server B ──► its local clients
                             └──► Server C ──► its local clients
```

Server A also delivers to its own local clients.

The adapter doesn't move connections between servers, and Redis Pub/Sub doesn't store messages.

### Starting Redis

```sh
docker run -d --name socketio-redis -p 127.0.0.1:6379:6379 redis:7-alpine
docker ps
docker exec -it socketio-redis redis-cli ping
```

`redis:7-alpine` is a small official Redis image. Binding to `127.0.0.1` keeps it off your network. The last command should print `PONG`.

### Installing the Redis Packages

```sh
npm install redis @socket.io/redis-adapter
```

- `redis` connects Node.js to the Redis server.
- `@socket.io/redis-adapter` teaches Socket.IO to broadcast through that connection.

We need two connections, because a Redis connection in subscriber mode is dedicated to receiving. Create <VPIcon icon="fas fa-folder-open"/>`config/`<VPIcon icon="fa-brands fa-js"/>`redis.js`:

```js
const { createClient } = require("redis");

const pubClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});
const subClient = pubClient.duplicate();

pubClient.on("error", (error) => console.error("Publisher error:", error));
subClient.on("error", (error) => console.error("Subscriber error:", error));

async function connectRedis() {
  await Promise.all([pubClient.connect(), subClient.connect()]);
  console.log("Redis connected");
}

module.exports = { pubClient, subClient, connectRedis };
```

### Connecting the Adapter

To test the adapter on its own, create `server-instance.js`. It has no authentication, so use it only locally:

```js
require("dotenv").config();

const express = require("express");
const http = require("node:http");
const { Server } = require("socket.io");
const { createAdapter } = require("@socket.io/redis-adapter");
const { pubClient, subClient, connectRedis } = require("./config/redis");

async function bootstrap() {
  const app = express();
  const httpServer = http.createServer(app);
  const io = new Server(httpServer);

  await connectRedis();
  io.adapter(createAdapter(pubClient, subClient));
  app.use(express.static("public"));

  io.on("connection", (socket) => {
    socket.on("chat:send", (message) => io.emit("chat:new", message));
  });

  // The command-line argument wins over PORT in .env
  const port = process.argv[2] || process.env.PORT || 3000;
  httpServer.listen(port, () => console.log(`Listening on ${port}`));
}

bootstrap().catch(console.error);
```

### Testing Two Servers

Run each command in its own terminal:

```sh
node server-instance.js 3000
node server-instance.js 3001
```

Open `http://localhost:3000` in one tab and `http://localhost:3001` in another. In each browser console, run:

```js
const test = io();
test.on("chat:new", (message) => console.log(message));
```

Then in one tab run `test.emit("chat:send", "Hello from the other server")`. The message should appear in both consoles.

---

## Load Balancers and Sticky Sessions

A **load balancer** distributes incoming traffic between instances. Common choices are Nginx, HAProxy, cloud load balancers, and Kubernetes ingress controllers. In this article, we'll use Nginx.

### Why Sticky Sessions Are Needed

With long-polling, one Socket.IO session consists of several HTTP requests. The server that accepted the first request keeps the session in its own memory.

If the next request reaches a different server, that server has never seen the session. It rejects the request, usually with an HTTP 400 error and a "Session ID unknown" message.

The same applies to the WebSocket upgrade. Remember that the client **starts with long-polling and then upgrades**. The upgrade request must reach the same server that created the session.

The fix is a **sticky session**: the load balancer always sends requests from the same client to the same server.

| Component | Problem it solves |
| --- | --- |
| Redis adapter | Shares broadcasts between instances |
| Sticky sessions | Sends all requests of a session to one instance |
| Nginx | Reverse proxy and load balancing |

These three solve different problems. The Redis adapter does **not** replace sticky sessions.

You can configure the client with `transports: ["websocket"]` to avoid the sticky-session requirement, because a WebSocket is a single long-lived connection. You then lose the long-polling fallback for networks that block WebSocket.

### An Example Nginx Configuration

Save this in a file such as <VPIcon icon="fas fa-folder-open"/>`/etc/nginx/conf.d/`<VPIcon icon="iconfont icon-nginx"/>`socketio.conf`:

```nginx title="/etc/nginx/conf.d/socketio.conf"
upstream socketio_backend {
    ip_hash;  # same client IP goes to the same server

    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
}

server {
    listen 80;
    server_name example.com;

    location /socket.io/ {
        proxy_pass http://socketio_backend;
        proxy_http_version 1.1;

        # Required for the WebSocket upgrade
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }
}
```

The file has three levels. The `upstream` block describes who receives the traffic. The `server` block describes which requests Nginx accepts. The `location` block describes how to forward them.

### Understanding the Upstream Block

```nginx title="/etc/nginx/conf.d/socketio.conf"
upstream socketio_backend {
    ip_hash;
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
}
```

- `upstream socketio_backend` defines a named group of servers. The name is yours to choose. We'll use it later in `proxy_pass`.
- `server 127.0.0.1:3000;` adds one Socket.IO instance to the group. `127.0.0.1` means the same machine, which fits our local test with two ports. In a real deployment, use the address or hostname of each machine or container, such as `server app1:3000;`.
- `ip_hash;` is the **sticky** part. Nginx computes a hash from the client IP address and uses it to pick a server. The same IP always gets the same server, as long as the group doesn't change.

`ip_hash` is simple, but it has limits:

- Many users behind one office or mobile network share an IP address, so they all land on one server and the load becomes uneven.
- If Nginx sits behind another proxy or a CDN, it sees that proxy's IP for every user, so all users may land on one server.
- If a user's IP changes, for example when switching from Wi-Fi to mobile data, they may reach a different server. The client simply reconnects with a new session, so your application must handle reconnection, as discussed earlier.
- If you remove a server from the list, the hash mapping changes for other users too. To take a server out temporarily, mark it with `down` instead of deleting the line.

Each `server` line accepts optional parameters:

| Parameter | Meaning | Example |
| --- | --- | --- |
| `weight` | Gives a server a larger share of traffic | `server 10.0.0.1:3000 weight=2;` |
| `max_fails` and `fail_timeout` | After this many failures within the time window, Nginx stops using the server for that same period | `max_fails=3 fail_timeout=30s` |
| `down` | Keeps the server in the list but sends it no traffic | `server 10.0.0.2:3000 down;` |

Nginx also supports `hash $remote_addr consistent;`, which behaves like `ip_hash` but moves fewer clients when you add or remove a server. Other options, such as hashing a cookie, exist as well, and the `sticky` directive are available only in the commercial NGINX Plus. A plain `least_conn` or round-robin policy is **not** sticky.

### Understanding the Server Block

```nginx title="/etc/nginx/conf.d/socketio.conf"
server {
    listen 80;
    server_name example.com;
    ...
}
```

- `listen 80;` tells Nginx to accept connections on port 80, the default HTTP port.
- `server_name example.com;` makes this block handle requests whose `Host` header is `example.com`. Replace it with your own domain.

In production, you would listen on port 443 with a TLS certificate and redirect port 80 to it. The browser then connects with `wss://` instead of `ws://`. This is a common source of problems, because many networks block unencrypted WebSocket traffic.

### Understanding the Location Block

```nginx title="/etc/nginx/conf.d/socketio.conf"
location /socket.io/ {
    ...
}
```

A `location` block applies only to matching request paths. Socket.IO uses <VPIcon icon="fas fa-folder-open"/>`/socket.io/` by default. If you change it with the `path` option on **both** the server and the client, change it here as well. Requests for any other path, such as your REST API, aren't handled by this block.

Now the directives inside it, one by one.

- `proxy_pass http://socketio_backend;` forwards the request to the upstream group named `socketio_backend`. Nginx picks the server using `ip_hash`. Because there is no path after the group name, the original path is sent unchanged.
- `proxy_http_version 1.1;`: By default, Nginx talks to the upstream with HTTP/1.0, which doesn't support the connection upgrade that WebSocket needs. HTTP/1.1 does.
- `proxy_set_header Upgrade $http_upgrade;` and `proxy_set_header Connection "upgrade";`

To start a WebSocket, the browser sends two headers: `Upgrade: websocket` and `Connection: Upgrade`. These are *hop-by-hop* headers, which means Nginx does **not** pass them to the upstream by default. We set them explicitly.

- `$http_upgrade` is a built-in variable holding the value of the client's `Upgrade` header.
- `"upgrade"` is written as a fixed string.

If you forget these two lines, long-polling still works, but the upgrade fails silently. The connection stays on long-polling, and your application feels slower without any visible error. In the browser's Network tab, you'll see no WebSocket connection.

Setting `Connection "upgrade"` on every request works for Socket.IO, but the Nginx documentation recommends a `map`, which sets it only when the client asked for an upgrade:

```nginx title="/etc/nginx/conf.d/socketio.conf"
# Outside the server block, in the http context
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

# Inside the location block
proxy_set_header Connection $connection_upgrade;
```

Without `proxy_set_header Host $host;`, Nginx sends the upstream's name as the `Host` header. This line keeps the original host name that the browser requested. It's important when your application builds URLs or checks the host.

Your Node.js server only sees Nginx as the client, so the connecting address would always be `127.0.0.1`. The `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;` and `proxy_set_header X-Forwarded-Proto $scheme;` headers pass along the real details:

`X-Forwarded-For` carries the real client IP. `$proxy_add_x_forwarded_for` appends the client address to any value already present.

And `X-Forwarded-Proto` tells your application whether the original request used `http` or `https`. `$scheme` holds that value.

This matters for the rate limiting we add later. Read the client address from the header:

```js
const clientIp =
  socket.handshake.headers["x-forwarded-for"]?.split(",")[0].trim() ??
  socket.handshake.address;
```

Only trust this header when every request passes through your own Nginx. Otherwise, a client can send a fake value.

Nginx closes a proxied connection if nothing is read from the upstream, or sent to it, for 60 seconds. This is the default. Each timeout (`proxy_read_timeout 3600s;` and `proxy_send_timeout 3600s;`) measures the gap between two reads or writes, **not** the total lifetime of the connection.

Socket.IO sends a heartbeat every 25 seconds by default (`pingInterval`), and the client has 20 seconds to answer (`pingTimeout`). So the connection is rarely silent for long. Still, a larger value gives you a safety margin and avoids unexpected disconnects. A very large value such as 3600 seconds also keeps dead connections open longer on Nginx.

Choose a value comfortably above `pingInterval + pingTimeout`, such as 120 seconds, unless you have a reason to go higher.

### Configuration Quick Reference

| Directive | What it does | What breaks without it |
| --- | --- | --- |
| `upstream` | Defines the group of [<VPIcon icon="fas fa-gobe"/>Socket.IO](http://Socket.IO) servers | Nothing to forward to |
| `ip_hash` | Sends the same client IP to the same server | Polling requests hit different servers, causing "Session ID unknown" errors |
| `server` (inside `upstream`) | Lists one instance | That instance gets no traffic |
| `listen` | Port Nginx accepts connections on | Nginx doesn't accept requests on that port |
| `server_name` | Which host name this block serves | Another block may handle the request |
| `location /socket.io/` | Applies the rules only to Socket.IO traffic | Rules apply to the wrong paths |
| `proxy_pass` | Forwards the request to the upstream group | Nothing is proxied |
| `proxy_http_version 1.1` | Allows the connection upgrade | WebSocket upgrade fails |
| `Upgrade` and `Connection` headers | Pass the WebSocket handshake through | Stuck on long-polling |
| `Host` | Keeps the original host name | The app sees the wrong host |
| `X-Forwarded-For` and `X-Forwarded-Proto` | Pass the real client IP and protocol | The app sees only `127.0.0.1` |
| `proxy_read_timeout` and `proxy_send_timeout` | How long Nginx waits during silence | Idle connections may be closed after 60 seconds |

### Testing the Configuration

Check the syntax, then reload Nginx without dropping existing connections:

```sh
sudo nginx -t
sudo nginx -s reload
```

Test the long-polling handshake through Nginx:

```sh
curl "http://example.com/socket.io/?EIO=4&transport=polling"
```

A working server returns text that starts with `0{"sid":"` followed by the session ID.

Then open your application in the browser, open the developer tools, and go to the Network tab. Filter by **WS**. A successful upgrade shows the status **101 Switching Protocols**. If you only see polling requests, check the `Upgrade` and `Connection` headers.

This configuration is illustrative. A real deployment also needs HTTPS, health checks, failure handling, and routes for the rest of your application.

---

## Redis Pub/Sub and Redis Streams

| Feature | Redis Pub/Sub | Redis Streams |
| --- | --- | --- |
| Communication | Publish/subscribe | Append-only log |
| Stores messages | No | Yes, until trimmed or deleted |
| Consumer groups | No | Yes |
| Replay | No | Yes |
| Typical usage | Live broadcasting | Event processing that must survive disconnections |

**Consumer groups** let several workers share the processing of one stream. How durable the stored data is depends on your Redis persistence settings.

The standard Redis adapter uses Pub/Sub, so you don't need Streams just to run it.

---

## Designing the Production Architecture

```plaintext
        Angular / React
              │
            Nginx
        ┌─────┴─────┐
    Node.js A    Node.js B      ◄──►  Redis Pub/Sub
    Socket.IO    Socket.IO            (used by the Redis adapter)
        └─────┬─────┘
      Business services
              │
           MongoDB
```

In the above, clients reach Node.js instances through Nginx. The instances share broadcasts through Redis and store data in MongoDB.

The message flow is:

1. The client connects through Nginx.
2. The server authenticates the connection.
3. The user asks to join a conversation.
4. The server checks membership and adds the socket to the room.
5. The client sends a message.
6. The server validates the payload and checks authorization again.
7. The message is saved in MongoDB.
8. The server broadcasts it, and the Redis adapter carries it to other instances.
9. Connected members receive it.

The key principle is **save first, then emit.**

### When Saving and Emitting Can Disagree

"Save first, then emit" still has a gap. Saving to the database and emitting the event are two separate operations. If the server crashes after the save and before the emit, the message exists, but nobody's notified until they synchronize. Emitting first and saving second is worse, because users can see a message that's never stored. This is known as the **dual-write problem**.

The Transactional Outbox pattern closes the gap:

1. In one database transaction, save the message and also insert a record into an `outbox` collection that says "this event must be published".
2. A separate publisher reads unpublished outbox records, emits them through Socket.IO, and marks them as published.

Because both writes are in the same transaction, either both exist or neither does. A crash after the transaction only delays publishing, and the publisher picks the record up when it runs again.

Here's a simplified sketch with the MongoDB driver:

```js
// 1. Save the message and the outbox record atomically
const session = client.startSession();
try {
  await session.withTransaction(async () => {
    await messages.insertOne(message, { session });
    await outbox.insertOne(
      { type: "chat:new", payload: message, publishedAt: null },
      { session }
    );
  });
} finally {
  await session.endSession();
}

// 2. Publish the pending events
async function publishOutbox() {
  const pending = await outbox
    .find({ publishedAt: null })
    .sort({ _id: 1 })
    .limit(100)
    .toArray();

  for (const event of pending) {
    io.to(`conversation:${event.payload.conversationId}`).emit(
      event.type,
      event.payload
    );
    await outbox.updateOne(
      { _id: event._id },
      { $set: { publishedAt: new Date() } }
    );
  }
}

setInterval(() => publishOutbox().catch(console.error), 1000);
```

Some things you should know before using it:

- Delivery becomes **at least once**. A crash between `emit` and `updateOne` publishes the event again, so clients must ignore message IDs they already have.
- If several server instances run the publisher, they can publish the same record twice. Run a single publisher, or let each instance claim records atomically first.
- MongoDB transactions require a replica set. A standalone server doesn't support them.
- Instead of polling, you can watch for new outbox records with MongoDB Change Streams.
- The pattern adds complexity. A chat that can already synchronize missed messages may be fine with "save first, then emit" plus synchronization. The outbox matters most when other systems must reliably react to every saved event, such as payments or order processing.

---

## Using Socket.IO with NestJS

Larger applications often need more structure. NestJS is a Node.js framework with modules, providers, dependency injection, guards, pipes, interceptors, and exception filters. For real-time features it offers WebSocket gateways.

| HTTP controller | WebSocket gateway |
| --- | --- |
| Receives HTTP requests | Receives socket events |
| `@Controller()` | `@WebSocketGateway()` |
| `@Get()` / `@Post()` | `@SubscribeMessage()` |
| `@Body()` | `@MessageBody()` |
| HTTP response | Event or acknowledgement |

The recommended layering is `ChatGateway then ChatService then Repository then Database`. The gateway handles communication, the service handles business rules, and the repository handles data access.

### Creating the NestJS Project

```sh
npm install -g @nestjs/cli
nest new socketio-nest-project
cd socketio-nest-project

npm install @nestjs/websockets @nestjs/platform-socket.io
npm install @nestjs/jwt class-validator class-transformer dotenv
npm install socket.io-client

nest g module chat
nest g service chat
nest g gateway chat
```

Why do we have each of these?

- `@nestjs/cli` provides the `nest` command. `-g` installs it globally.
- `@nestjs/websockets` and `@nestjs/platform-socket.io` add gateways that run on Socket.IO.
- `@nestjs/jwt` verifies tokens through an injectable service.
- `class-validator` and `class-transformer` validate incoming data.
- `dotenv` loads `.env`. Add `import 'dotenv/config';` as the first line of `main.ts`.
- `socket.io-client` is for writing a test client. A real frontend installs it in its own project.

```sh title="file structure"
src/
├── chat/
│   ├── chat.module.ts
│   ├── chat.gateway.ts
│   └── chat.service.ts
├── app.module.ts
└── main.ts
```

### Creating the Gateway

```ts title="chat.gateway.ts"
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: 'http://localhost:4200' } })
export class ChatGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage('chat:send')
  handleMessage(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket,
  ) {
    console.log('Message from', client.id, message);
    this.server.emit('chat:message', message);
  }
}
```

- `@WebSocketGateway()` marks the class as a gateway and accepts options such as port, namespace, and CORS.
- `@WebSocketServer()` injects the Socket.IO server.
- `@SubscribeMessage()` registers a handler for an event.
- `@MessageBody()` extracts the payload.
- `@ConnectedSocket()` gives you the sender's socket.

This first version has no security. We'll add it below.

Gateways also have lifecycle hooks:

```ts title="chat.gateway.ts"
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  WebSocketGateway,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway()
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  afterInit(server: Server) {
    console.log('Gateway initialized');
  }

  handleConnection(client: Socket) {
    console.log('Connected:', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Disconnected:', client.id);
  }
}
```

Lifecycle hooks don't replace authentication or authorization.

### Separating Business Logic with Services

Putting everything in the gateway makes it hard to test and maintain. <VPIcon icon="iconfont icon-typescript"/>`chat.service.ts`:

```ts title="chat.service.ts"
import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

@Injectable()
export class ChatService {
  private messages: Array<{
    id: string;
    senderId: string;
    content: string;
    createdAt: Date;
  }> = [];

  createMessage(senderId: string, content: string) {
    const message = { id: randomUUID(), senderId, content, createdAt: new Date() };
    this.messages.push(message);
    return message;
  }

  getMessages() {
    return this.messages;
  }
}
```

The array is for learning purposes here. You should use a database in production. Inject the service into the gateway through its constructor:

```ts
constructor(private readonly chatService: ChatService) {}
```

Register everything in <VPIcon icon="iconfont icon-typescript"/>`chat.module.ts`, including the services used in the next sections:

```ts title="chat.module.ts"
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';
import { ConversationService } from './conversation.service';

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRET,
        verifyOptions: { algorithms: ['HS256'] },
      }),
    }),
  ],
  providers: [ChatGateway, ChatService, ConversationService],
})
export class ChatModule {}
```

### Validating Data with DTOs

A client might send fields it shouldn't control:

```json
{
  "conversationId": "3f2b8c1a-9d4e-4f6a-8b2c-1e5d7a9c0b34",
  "content": "Hello everyone",
  "isAdmin": true
}
```

A **DTO** (Data Transfer Object) describes exactly what's allowed.

`send-message.dto.ts`:

```ts
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';

export class SendMessageDto {
  @IsUUID()
  conversationId!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  content!: string;
}
```

Because of `@IsUUID()`, the NestJS examples use UUIDs rather than strings like `conversation-123`.

Apply a `ValidationPipe` in the gateway:

```ts
import { UsePipes, ValidationPipe } from '@nestjs/common';
import { MessageBody, SubscribeMessage, WsException } from '@nestjs/websockets';
import { SendMessageDto } from './send-message.dto';

// Inside the gateway class:
@SubscribeMessage('chat:send')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => new WsException(errors),
  }),
)
handleMessage(@MessageBody() data: SendMessageDto) {
  console.log(data);
}
```

- `whitelist` removes properties that aren't in the DTO.
- `forbidNonWhitelisted` rejects the request instead of silently removing them.
- `transform` converts the plain object into a `SendMessageDto` instance.
- `exceptionFactory` turns validation errors into `WsException`. HTTP exceptions would reach a socket client only as a generic internal error.

The client receives these errors on the `exception` event, not through the acknowledgement:

```js
socket.on("exception", (error) => console.log(error));
```

You should **validate every event, not only** `chat:send`**.** Every event that receives data from the client needs its own validation, including small ones such as `conversation:join`. A missing check on a "simple" event is still an open door.

The `ValidationPipe` skips primitive types such as `string`. A handler declared as `@MessageBody() conversationId: string` is therefore **not validated at all**. To validate it, the client sends an object, and the handler receives a DTO class:

```ts title="join-conversation.dto.ts"
import { IsUUID } from 'class-validator';

export class JoinConversationDto {
  @IsUUID()
  conversationId!: string;
}
```

Instead of repeating the pipe options on every handler, define the pipe once and reuse it:

```ts title="ws-validation.pipe.ts"
import { ValidationPipe } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';

export const wsValidationPipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
  exceptionFactory: (errors) => new WsException(errors),
});
```

Then apply `@UsePipes(wsValidationPipe)` to every handler that reads client data.

### Authorizing Rooms in NestJS

```ts title="conversation.service.ts"
import { Injectable } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';

@Injectable()
export class ConversationService {
  async isMember(userId: string, conversationId: string): Promise<boolean> {
    // Replace with a database query.
    return (
      userId === 'user-123' &&
      conversationId === '3f2b8c1a-9d4e-4f6a-8b2c-1e5d7a9c0b34'
    );
  }

  async ensureMember(userId: string, conversationId: string) {
    if (!(await this.isMember(userId, conversationId))) {
      throw new WsException('Access denied');
    }
  }
}
```

Add it to the gateway's constructor, then use it together with the DTO and the shared pipe:

```ts
import { UsePipes } from '@nestjs/common';
import { wsValidationPipe } from './ws-validation.pipe';
import { JoinConversationDto } from './join-conversation.dto';

// Inside the gateway class:
@UsePipes(wsValidationPipe)
@SubscribeMessage('conversation:join')
async handleJoinConversation(
  @MessageBody() data: JoinConversationDto,
  @ConnectedSocket() client: Socket,
) {
  await this.conversationService.ensureMember(
    client.data.user.id,
    data.conversationId,
  );
  await client.join(`conversation:${data.conversationId}`);
  return { success: true };
}
```

So how does the client receive the result? The returned value is **not** delivered automatically. It's sent as an acknowledgement only when the client passed a callback as the last argument of `emit()`. If the client did not, the return value is silently discarded.

Errors behave differently. When the handler throws, for example `WsException('Access denied')` or a validation error, NestJS emits an `exception` event to the client. The acknowledgement callback is **not** called. A client that waits for an acknowledgement without a timeout would wait forever when the request fails.

So the client should listen for `exception` and use a timeout:

```js
const conversationId = "3f2b8c1a-9d4e-4f6a-8b2c-1e5d7a9c0b34";

// Errors thrown by the handler arrive here
socket.on("exception", (error) => console.log("Server error:", error));

// Success arrives in the acknowledgement callback
socket.timeout(5000).emit(
  "conversation:join",
  { conversationId },
  (error, response) => {
    if (error) {
      // No acknowledgement within 5 seconds
      return console.log("No acknowledgement");
    }
    console.log(response); // { success: true }
  }
);
```

`client.data.user` exists only after authentication, which we set up next. Check membership again when sending messages, because permissions can change.

### Authenticating Gateways with JWT

To reject unauthenticated clients **during the handshake**, register Socket.IO middleware in `afterInit`:

```ts
// Inside the gateway class, with JwtService added to the constructor
afterInit(server: Server) {
  server.use(async (socket, next) => {
    try {
      const payload = await this.jwtService.verifyAsync(
        socket.handshake.auth?.token,
      );
      if (!payload.sub || !payload.exp) throw new Error('Missing claims');

      socket.data.user = { id: payload.sub, role: payload.role };
      socket.data.tokenExpiresAt = payload.exp * 1000;
      next();
    } catch {
      next(new Error('INVALID_OR_EXPIRED_TOKEN'));
    }
  });
}
```

A **guard** runs before an individual event handler. It can enforce expiration on protected events. `ws-jwt.guard.ts`:

```ts
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';
import { Socket } from 'socket.io';

@Injectable()
export class WsJwtGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const client = context.switchToWs().getClient<Socket>();

    if (!client.data.user || Date.now() >= client.data.tokenExpiresAt) {
      throw new WsException('Unauthorized');
    }
    return true;
  }
}
```

Apply it to a handler:

```ts
@UseGuards(WsJwtGuard) // import UseGuards from '@nestjs/common'
@SubscribeMessage('chat:send')
async handleMessage(
  @MessageBody() data: SendMessageDto,
  @ConnectedSocket() client: Socket,
) {
  const userId = client.data.user.id;
  await this.conversationService.ensureMember(userId, data.conversationId);
  return this.chatService.createMessage(userId, data.content);
}
```

Keep the `@UsePipes()` decorator from the validation section on this handler too. In a complete application, store the conversation ID with the message and then broadcast it to the room.

A guard alone doesn't reject the connection itself. That's the middleware's job.

---

## Production Security Checklist

| Risk | Recommended protection |
| --- | --- |
| User impersonation | Verify tokens on the server |
| Unauthorized room access | Check resource membership |
| Unauthorized sending | Check permissions on every send |
| Expired tokens | Track expiration, disconnect, and re-authenticate |
| Large payloads | Set `maxHttpBufferSize` and validate field lengths |
| Spam | Apply rate limiting |
| Unexpected properties | Validate with DTOs or a schema |
| Duplicate messages | Idempotency with a unique database index |
| Leaked internal errors | Return safe error codes |
| Removed members | Remove their sockets from the room |
| Untrusted origins | Configure CORS and check `Origin` with `allowRequest` |

Socket.IO doesn't secure your application automatically.

Limit the size of a single message with `maxHttpBufferSize`. The default is 1 MB, which is large for chat text:

```js
const io = new Server(httpServer, {
  maxHttpBufferSize: 100 * 1024, // 100 KB per message
});
```

### Rate Limiting Events

Socket.IO has no built-in rate limiter. A **packet middleware**, registered with `socket.use()`, runs before every event handler of that socket. That makes it a good place to count events and block the extra ones. To block an event, don't call `next()`, and the handler never runs.

The harder part is telling the client that its event was rejected. Two details are important here:

- If the client asked for an acknowledgement, the callback is the **last element** of the packet. A client that didn't ask for one has no callback, so the rejection would go unnoticed.
- Calling `next(new Error(...))` does **not** send the error to the client. It emits an `error` event on the server-side socket, and the client's acknowledgement callback never fires.

So the middleware below replies through the acknowledgement when there is one, and otherwise emits a separate `rate_limited` event.

Counting events in a local variable isn't enough either. A user can open several tabs, and with several servers each one would keep its own count. We count **per user in Redis**, so every instance shares the same counter. Create <VPIcon icon="fa-brands fa-js"/>`rate-limiter.js`:

```js title="rate-limiter.js"
// Atomic: increments the counter and sets the expiry in one step,
// so a crash can never leave a counter without an expiry.
const script = `
local count = redis.call("INCR", KEYS[1])
if count == 1 then redis.call("EXPIRE", KEYS[1], ARGV[1]) end
return count`;

async function isRateLimited(redis, key, limit, windowSeconds) {
  const count = await redis.eval(script, {
    keys: [key],
    arguments: [String(windowSeconds)],
  });
  return count > limit;
}

function rateLimitMiddleware(socket, redis, { limit = 50, windowSeconds = 10 } = {}) {
  return async ([event, ...args], next) => {
    let limited = false;

    try {
      limited = await isRateLimited(redis, `rl:user:${socket.data.user.id}`, limit, windowSeconds);
    } catch (error) {
      // Decide deliberately: here we fail open, so a Redis outage does not block everyone.
      console.error("Rate limiter unavailable:", error.message);
    }

    if (!limited) return next();

    // Event was blocked. Tell the client in the way it can receive.
    const ack = args.at(-1);
    if (typeof ack === "function") {
      ack({ ok: false, error: "RATE_LIMITED" });
    } else {
      socket.emit("rate_limited", { event });
    }
  };
}
module.exports = { isRateLimited, rateLimitMiddleware };
```

Register it in the `connection` handler. It must run after the authentication middleware, because it needs `socket.data.user`. It uses `pubClient` from <VPIcon icon="fas fa-folder-open"/>`config/`<VPIcon icon="fa-brands fa-js"/>`redis.js`, which is a normal Redis connection, unlike the subscriber connection, which can't run commands:

```js
const { pubClient } = require("./config/redis");
const { rateLimitMiddleware } = require("./rate-limiter");

io.on("connection", (socket) => {
  socket.use(
    rateLimitMiddleware(socket, pubClient, { limit: 50, windowSeconds: 10 })
  );
});
```

On the client, listen for the extra event:

```js
socket.on("rate_limited", ({ event }) => {
  console.warn(`Slow down: "${event}" was blocked`);
});
```

A few things to know about this design:

- The Lua script runs atomically inside Redis. It increments the counter and sets the expiry in one step. With two separate commands, a crash in between could leave a counter without an expiry, and the user would stay blocked forever.
- This is a **fixed window**. A user can send 50 events at the end of one window and 50 more at the start of the next. Sliding-window and token-bucket algorithms are stricter.
- If Redis is unreachable, this code **fails open** and lets the event through. You should make that choice deliberately. Failing closed protects the server, but it blocks every user during a Redis outage.
- This limits events, not connection attempts. Limit those in Nginx, for example with `limit_req` and `limit_conn`.

---

## Final Design Principles

| Component | Responsibility |
| --- | --- |
| Angular / React | User interface |
| [<VPIcon icon="fas fa-globe"/>Socket.IO](http://Socket.IO) client | Real-time client communication |
| Nginx | Reverse proxy and load balancing |
| Gateway | Event and connection management |
| Middleware and guards | Identity verification |
| Authorization service | Permission checks |
| Chat service | Business logic |
| Repository | Database operations |
| MongoDB | Persistent messages and conversations |
| Redis adapter | Cross-instance broadcasting |

Some key points to keep in mind:

1. Never confuse a socket ID with a user ID.
2. Never trust identity supplied by the client.
3. Authenticate connections and authorize operations.
4. Never allow unrestricted room joining.
5. Validate every incoming payload.
6. Save important messages before broadcasting them.
7. Use acknowledgements to report results.
8. Use idempotency to prevent duplicate effects.
9. Don't confuse reconnection with message recovery.
10. Treat the database as the source of truth.
11. Use an adapter when several servers must coordinate.
12. Keep gateways separate from business logic.
13. Treat real-time delivery as a distributed systems problem.

---

## Conclusion

Socket.IO provides the communication foundation for real-time applications, but production systems need more architectural decisions on top of it.

We started with the difference between HTTP and WebSocket, built a basic application, and explored events, acknowledgements, rooms, and namespaces. Then we covered authentication, authorization, token expiration, reconnection, delivery guarantees, and idempotency. Finally, we looked at scaling with Redis and Nginx, and at structuring the application with NestJS.

The key lesson is that **real-time communication, persistence, authorization, and distributed delivery are separate responsibilities.** A reliable system designs each of them explicitly.

A good next step is to build a complete messaging application with private and group chats, online presence, typing indicators, read receipts, file uploads, persistence, tests, and deployment.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js",
  "desc": "Modern apps aren't limited to the traditional request-response model anymore. Users expect updates to appear right away, without refreshing the page or asking the server over and over again for new da",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/socket-io-handbook-build-scalable-real-time-systems-with-node-js/",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
