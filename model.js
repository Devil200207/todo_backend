const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URL);

const UserSchema = new mongoose.Schema({
    username:String,
    password:String,
})

const TodoSchema = new mongoose.Schema({
    title: String,
    description:String,
    userId:mongoose.Types.ObjectId
})

const UserModel = mongoose.model("users",UserSchema);
const TodoModel = mongoose.model("todos",TodoSchema);


module.exports = {
    UserModel,
    TodoModel
}