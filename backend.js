const http = require('http');

let patients = [
    {id: 1, name: 'John Doe', age: 30, disease: 'Flu', date: '2024-01-15'},
    {id: 2, name: 'Mary Smith', age: 25, disease: 'Cold', date: '2024-01-20'}
];

http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Healthcare Backend API',
            endpoints: [
                'GET /patients - Get all patients',
                'POST /patients - Add new patient',
                'GET /patients/:id - Get patient by ID'
            ]
        }));
    }
    else if (req.url === '/patients' && req.method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify(patients));
    }
    else if (req.url === '/patients' && req.method === 'POST') {
        let body = '';
        req.on('data', d => body += d);
        req.on('end', () => {
            const patient = JSON.parse(body);
            patient.id = patients.length + 1;
            patients.push(patient);
            res.writeHead(201);
            res.end(JSON.stringify(patient));
        });
    }
    else if (req.url.startsWith('/patients/') && req.method === 'GET') {
        const id = parseInt(req.url.split('/')[2]);
        const patient = patients.find(p => p.id === id);
        if (patient) {
            res.writeHead(200);
            res.end(JSON.stringify(patient));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({error: 'Not found'}));
        }
    }
    else {
        res.writeHead(404);
        res.end(JSON.stringify({error: 'Route not found'}));
    }
}).listen(3000, () => console.log('Backend running on http://localhost:3000'));
