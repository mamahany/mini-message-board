const express = require('express');
const router = express.Router();
const {addMessage} = require('../db');

router.get('/', (req,res)=>{
    res.render('form');
});

router.post('/', (req, res)=>{
    const messageText = req.body.messageText;
    const messageUser = req.body.messageUser;
    addMessage({ text: messageText, user: messageUser, added: new Date() });
    res.redirect('/');
})
module.exports = router;