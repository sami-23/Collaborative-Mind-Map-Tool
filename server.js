const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

mongoose.connect('mongodb://localhost/mindmaps', { useNewUrlParser: true, useUnifiedTopology: true });

const MindMapSchema = new mongoose.Schema({
  nodes: Array
});

const MindMap = mongoose.model('MindMap', MindMapSchema);

app.use(express.static(path.join(__dirname, 'client/build')));

io.on('connection', (socket) => {
  console.log('New client connected');

  socket.on('loadMap', async (callback) => {
    const mindMap = await MindMap.findOne();
    callback(mindMap);
  });

  socket.on('updateMap', async (nodes) => {
    await MindMap.updateOne({}, { nodes }, { upsert: true });
    socket.broadcast.emit('mapUpdated', nodes);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

server.listen(4000, () => console.log('Server running on port 4000'));