import fs from 'fs';
import http from 'http';
const PORT = 3000;



const server = http.createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
    console.log(req.url);
    console.log(req.method);
    res.writeHead(200, 'ok', { 'Content-Type': 'text/html' });
    res.write(fs.readFileSync('index.html', 'utf-8'));
    const test = fs.readFileSync('example.txt', 'utf-8');
    console.log(test);

    res.end();

})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});