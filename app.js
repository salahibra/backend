require('dotenv').config({path: './.env'});
const express = require('express');
const path = require('path');


const app = express();
const expressLayouts = require('express-ejs-layouts');


app.use(express.static(path.join(__dirname, 'public')));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', '../views/layouts/layout');



app.use((req, res, next)=>{
    const now = new Date().toDateString();
    console.log(`${now}: une requete ${req.method} est arrivee !`);
    next();
});
app.use((req, res, next)=>{
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    next();
});
app.use((req, res)=>{
    res.render('pages/home', {user: 'SALAH Ibrahim'})
});

const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`le serveur ecoute sur http:127.0.0.1:${port}/`);
});

