
const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);
const port = process.env.PORT || 3001;

app.use(express.static(__dirname + '/public'));

function onConnection(socket){
  socket.on("joinRoom", function(data){
  var room = data.room;
  var name = data.name || "Student";
  var existing = io.sockets.adapter.rooms.get(room);
  if(existing && existing.size >= 50){
    socket.emit('roomFull');
    return; node 
  }
  socket.join(room);
  socket.room = room;
  socket.username = name;
  console.log(name + " joined room: " + room);
  var clients = io.sockets.adapter.rooms.get(room);
  var users = [];
  if(clients){
    clients.forEach(function(id){
      var s = io.sockets.sockets.get(id);
      if(s && s.username) users.push(s.username);
    });
  }
  io.to(room).emit('userList', users);
});

  socket.on('drawing', function(data){
    socket.to(socket.room).emit('drawing', data);
    console.log(data);
  });
  
  socket.on('rectangle', function(data){
    socket.to(socket.room).emit('rectangle', data);
    console.log(data);
  });
  
  socket.on('linedraw', function(data){
    socket.to(socket.room).emit('linedraw', data);
    console.log(data);
  });
  
   socket.on('circledraw', function(data){
    socket.to(socket.room).emit('circledraw', data);
    console.log(data);
  });
  
  socket.on('ellipsedraw', function(data){
    socket.to(socket.room).emit('ellipsedraw', data);
    console.log(data);
  });
  
  socket.on('textdraw', function(data){
    socket.to(socket.room).emit('textdraw', data);
    console.log(data);
  });
  
  socket.on('copyCanvas', function(data){
    socket.to(socket.room).emit('copyCanvas', data);
    console.log(data);
  });
  
  socket.on('Clearboard', function(data){
    socket.to(socket.room).emit('Clearboard', data);
    console.log(data);
  });
 
}

io.on('connection', onConnection);

http.listen(port, () => console.log('listening on port ' + port));
