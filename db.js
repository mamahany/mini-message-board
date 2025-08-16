const messages = [
    {
      text: "Hi there!",
      user: "Amando",
      added: new Date()
    },
    {
      text: "Hello World!",
      user: "Charles",
      added: new Date()
    }
];

const addMessage = (message)=>{
    messages.push(message)
}

const findMessageById = (id)=>{
    return messages[id];
}

module.exports = {messages, addMessage, findMessageById};