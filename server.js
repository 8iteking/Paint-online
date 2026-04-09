const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http, {
    cors: {
        origin: "*", // Her yerden gelen bağlantıya izin ver bro
        methods: ["GET", "POST"]
    }
});

// Server'ın açık olduğunu test etmek için ana sayfa mesajı
app.get('/', (req, res) => {
    res.send('<h1>Bro-Paint Server Yayında! 🚀</h1><p>Sinyal kulesi mermi gibi çalışıyor kanka.</p>');
});

io.on('connection', (socket) => {
    console.log('Bir bro damladı, ID:', socket.id);

    // Odaya katılma (Room sistemi)
    socket.on('join-room', (room) => {
        socket.join(room);
        console.log(`Eleman "${room}" odasına daldı.`);
    });

    // Çizim verisini dağıtma
    socket.on('drawing', (data) => {
        // Çizen eleman hariç o odadaki diğer herkese veriyi fırlat
        socket.to(data.room).emit('drawing', data);
    });

    socket.on('disconnect', () => {
        console.log('Bir bro koptu, ID:', socket.id);
    });
});

// Render ve diğer platformlar için port ayarı
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`Server ${PORT} portunda fişeklendi!`);
});
