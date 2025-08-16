const express = require('express');
const app = express();
const ejs = require('ejs');
const path = require('path');
require('dotenv').config();
const {findMessageById} = require('./db')
const indexRouter = require('./routes/index');
const newMessageRouter = require('./routes/newMessage');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter);
app.use('/new', newMessageRouter);

app.get('/:id', (req, res)=>{
    const {id} = req.params;
    const message = findMessageById(id)
    res.render('message', {message})
})
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.listen(process.env.PORT, (error)=>{
    if(error){
        console.log(error);
    }
    console.log(`Server listening on port ${process.env.PORT}`)
})