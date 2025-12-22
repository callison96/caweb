---
title: "Real-Time Chat Application with WebSockets"
date: 2024-06-20
draft: false
description: "A high-performance real-time chat application supporting 50K+ concurrent connections"
role: "Full-Stack Engineer"
teamSize: 3
duration: "5 months"
technologies: ["Node.js", "Socket.io", "React", "MongoDB", "Redis", "Docker", "AWS"]
demoUrl: "https://chat-demo.example.com"
sourceUrl: "https://github.com/yourusername/realtime-chat"
image: "/images/portfolio/chat-1.svg"
gallery:
  - "/images/portfolio/chat-1.svg"
  - "/images/portfolio/chat-2.svg"
---

## Project Overview

Developed a production-ready real-time chat application using WebSockets that supports 50,000+ concurrent users, with features including private messaging, group chats, file sharing, and message history.

## Key Features

- **Real-time Messaging**: Instant message delivery with Socket.io
- **Group Chats**: Create and manage group conversations
- **File Sharing**: Upload and share images, documents (up to 25MB)
- **Message History**: Persistent chat history with search
- **Typing Indicators**: Live typing notifications
- **Read Receipts**: Message delivery and read status
- **User Presence**: Online/offline status with "last seen"
- **Push Notifications**: Browser and mobile push notifications

## Technical Implementation

### WebSocket Server

Built scalable WebSocket server with horizontal scaling:

```javascript
// Server setup with Socket.io and Redis adapter
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const redis = require('redis');
const { createAdapter } = require('@socket.io/redis-adapter');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: process.env.CLIENT_URL },
  adapter: createAdapter(redis.createClient()),
});

// Connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  
  // Join user to their personal room
  socket.on('authenticate', async (token) => {
    const user = await verifyToken(token);
    socket.userId = user.id;
    socket.join(`user:${user.id}`);
    
    // Update online status
    await redis.set(`presence:${user.id}`, 'online', 'EX', 300);
    io.emit('user:status', { userId: user.id, status: 'online' });
  });
  
  // Direct message
  socket.on('message:send', async (data) => {
    const message = await Message.create({
      senderId: socket.userId,
      receiverId: data.receiverId,
      content: data.content,
      timestamp: Date.now(),
    });
    
    // Send to recipient
    io.to(`user:${data.receiverId}`).emit('message:new', message);
    
    // Send delivery receipt to sender
    socket.emit('message:delivered', { messageId: message.id });
  });
  
  // Typing indicator
  socket.on('typing:start', (data) => {
    io.to(`user:${data.receiverId}`).emit('typing:indicator', {
      userId: socket.userId,
      isTyping: true,
    });
  });
  
  // Disconnect handling
  socket.on('disconnect', async () => {
    await redis.set(`presence:${socket.userId}`, 'offline', 'EX', 86400);
    await redis.set(`lastseen:${socket.userId}`, Date.now());
    io.emit('user:status', { userId: socket.userId, status: 'offline' });
  });
});
```

### React Frontend

Modern React frontend with hooks and real-time updates:

```jsx
// Chat Component
import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

function ChatWindow({ currentUser, selectedContact }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const socketRef = useRef();
  
  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io(process.env.REACT_APP_SOCKET_URL, {
      auth: { token: localStorage.getItem('authToken') }
    });
    
    // Listen for new messages
    socketRef.current.on('message:new', (message) => {
      setMessages(prev => [...prev, message]);
      
      // Send read receipt
      socketRef.current.emit('message:read', {
        messageId: message.id
      });
    });
    
    // Typing indicator
    socketRef.current.on('typing:indicator', ({ userId, isTyping }) => {
      if (userId === selectedContact.id) {
        setIsTyping(isTyping);
      }
    });
    
    return () => socketRef.current.disconnect();
  }, [selectedContact]);
  
  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    socketRef.current.emit('message:send', {
      receiverId: selectedContact.id,
      content: newMessage,
    });
    
    setNewMessage('');
  };
  
  const handleTyping = (e) => {
    setNewMessage(e.target.value);
    
    // Debounced typing indicator
    socketRef.current.emit('typing:start', {
      receiverId: selectedContact.id
    });
    
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      socketRef.current.emit('typing:stop', {
        receiverId: selectedContact.id
      });
    }, 1000);
  };
  
  return (
    <div className="chat-window">
      <div className="messages">
        {messages.map(msg => (
          <Message key={msg.id} data={msg} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>
      
      <div className="input-area">
        <input
          value={newMessage}
          onChange={handleTyping}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
```

## Scaling Strategy

### Horizontal Scaling with Redis Adapter

- Multiple Node.js instances behind load balancer
- Redis pub/sub for broadcasting messages across servers
- Session affinity not required - users can connect to any server

### Database Optimization

```javascript
// MongoDB schema with indexing
const messageSchema = new mongoose.Schema({
  senderId: { type: ObjectId, ref: 'User', index: true },
  receiverId: { type: ObjectId, ref: 'User', index: true },
  content: String,
  timestamp: { type: Date, index: true },
  readAt: Date,
  deliveredAt: Date,
});

// Compound index for querying conversation
messageSchema.index({ senderId: 1, receiverId: 1, timestamp: -1 });

// TTL index for automatic deletion of old messages
messageSchema.index({ timestamp: 1 }, { expireAfterSeconds: 7776000 }); // 90 days
```

## Performance Optimizations

1. **Connection Management**: Heartbeat mechanism to detect stale connections
2. **Message Batching**: Batch multiple messages for efficiency
3. **Binary Protocol**: Use msgpack for smaller payload sizes
4. **Lazy Loading**: Infinite scroll for message history
5. **CDN**: CloudFront for static assets and uploaded files

## Results & Impact

- ✅ **50K Concurrent Users** - Handled during peak hours
- ✅ **<100ms Latency** - Average message delivery time
- ✅ **99.95% Uptime** - Reliable service with auto-recovery
- ✅ **1M Messages/Day** - Successfully processed at scale
- ✅ **Zero Data Loss** - Durable message persistence

## Technologies Used

**Backend**: Node.js, Express, Socket.io  
**Frontend**: React, Redux, Socket.io-client  
**Database**: MongoDB, Redis  
**File Storage**: AWS S3  
**Infrastructure**: Docker, AWS ECS, AWS CloudFront  
**Monitoring**: CloudWatch, Datadog

## Challenges & Solutions

**Challenge**: Memory leaks with long-running connections  
**Solution**: Implemented connection recycling and memory profiling

**Challenge**: Race conditions in message ordering  
**Solution**: Added vector clocks for causal consistency

**Challenge**: File uploads blocking event loop  
**Solution**: Direct S3 uploads with presigned URLs

## Future Enhancements

- [ ] End-to-end encryption
- [ ] Voice and video calls
- [ ] Message reactions and threading
- [ ] Bots and integrations API
- [ ] Desktop app with Electron
