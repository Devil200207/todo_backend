require("dotenv").config();
const express = require('express');
const app = express();
const authMiddleware = require('./middleware');
const jwt = require('jsonwebtoken');
const {UserModel,TodoModel} = require("./model");
const { Types } = require("mongoose");

app.use(express.json());

app.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    const existingUser = await UserModel.findOne({ username });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await UserModel.create({ username, password });
    // const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY);
    res.json({ userId: user._id });
});

app.post('/signin', async (req, res) => {
    const { username, password } = req.body;
    const user = await UserModel.findOne({ username,password });
    if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY);
    res.json({ token });
});

app.post('/todo', authMiddleware, async (req, res) => {
    const userId = req.userId;
    const {title,description} = req.body;

    const newtodo = await TodoModel.create({
        title,
        description,
        userId
    })

    res.status(201).send({
        message: "user creted",
        todo: newtodo
    })

});

app.get('/todo', authMiddleware, async (req, res) => {
    const userId = req.userId;

    const all_todo = await TodoModel.find({userId:new Types.ObjectId(userId)});
    res.status(201).send({all_todo});
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});