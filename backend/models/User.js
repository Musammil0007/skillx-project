import mongoose from "mongoose"
const userScema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "please enter your name"]

    },
    email: {
        type: String,
        required: [true, "please enter your email"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "please enter your password"],
        minlength: 8
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

},
    {
        timestamps: true
    })
export default mongoose.model("User",userScema);