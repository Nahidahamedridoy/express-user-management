const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

//middleware
app.use(cors())
app.use(express.json());

app.get('/', (req, res) => {
    res.send('hello from users world!');
})

const users = [
    { id: 1, name: 'ridoy', email: 'ridoy@gmail.com' },
    { id: 2, name: 'lal', email: 'lal  @gmail.com' },
    { id: 3, name: 'abir', email: 'abir @gmail.com' },
]

app.get('/users', (req, res) => {
    res.send(users);
})

app.post('/users', (req, res) => {
    console.log("post method is working" , req.body);

    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);

    res.send({ success: true, data: newUser , message: "post method is working"});
})

app.get('/products', (req, res) => {
    res.send('products are jumping up ')
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})