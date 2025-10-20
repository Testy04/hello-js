require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT

const loggerMiddleware = (req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.originalUrl}`);
    next(); 
};

app.use(loggerMiddleware);

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send('<h1>My Week 2 API!</h1>');
});


app.get('/user/:id', (req, res) => {
  
    const userId = req.params.id;
    res.send(`User ${userId} profile.`);
});

app.post('/user', (req, res, next) => {
  
    const { name, email } = req.body;

    
    if (!name || !email) {
        const error = new Error('Missing required data: name and email are needed.');
        error.statusCode = 400; 
        return next(error);
    }

   
    res.status(200).json({
        message: `Hello, ${name}!`
    });
});



app.use((err, req, res, next) => {
    console.error(`Error encountered: ${err.message}`);
    const statusCode = err.statusCode || 500;
    
    res.status(statusCode).json({
        error: {
            message: err.message,
            statusCode: statusCode
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});