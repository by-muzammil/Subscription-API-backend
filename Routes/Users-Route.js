import { Router } from "express";
import { getUsers, getUser, createUser, updateUser, deleteUser } from "../Controllers/userController.js";
import authorize from '../Middlewares/authMiddleware.js'
const userRouter = Router();

userRouter.get('/', getUsers)

userRouter.get('/:id', authorize ,getUser)

userRouter.post('/', createUser)

userRouter.put('/:id', authorize,updateUser)

userRouter.delete('/:id',authorize, deleteUser)

export default userRouter;