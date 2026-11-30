import User from '../Models/userModel.js'
import bcrypt from 'bcryptjs'
export const getUsers = async (req, res, next ) => {
    try {
        const users = await User.find();
        res.status(200).json({success: true, data: users})
    } catch (error) {
        next(error)
    }
}

export const getUser = async (req, res, next) =>{
    try {
    const user = await User.findById(req.params.id).select('-password')

    if(!user) {
        const error = new Error('User not found')
        error.statusCode = 404
        throw error
    }

    res.status(200).json({success: true , data: user})

    }
    catch(error){
        next(error)
    }
}

export const createUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            const error = new Error('User already exists');
            error.statusCode = 409;
            throw error;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const user = newUser.toObject();
        delete user.password;

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user
        });

    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        const { name, email, password } = req.body;

        if (email && email !== user.email) {
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                const error = new Error('Email already exists');
                error.statusCode = 409;
                throw error;
            }

            user.email = email;
        }

        if (name !== undefined) {
            user.name = name;
        }

        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        await user.save();

        const updatedUser = user.toObject();
        delete updatedUser.password;

        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser
        });

    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};