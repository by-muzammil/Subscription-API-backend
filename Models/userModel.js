import mongoose from 'mongoose';

const userSchema =  new mongoose.Schema({
    name: {
        type: String,
        required : [true, 'Please provide user name'],
        trim : true,
        minLength : 4,
        maxLength : 30
    },

    email: {
        type: String,
        required: [true, 'Please provide user email'],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/,'Please provide a valid email result'],
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minLength: 6,

    }
}, {timestamps: true})

const User = mongoose.model('User', userSchema)
export default User;