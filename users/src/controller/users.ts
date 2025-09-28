import { Request, Response } from "express";
import { User, IUser } from "../models/users";
import { z } from "zod";

export async function getAllUsers(req: Request, res: Response) {
    try {
        const users = await User.find();
        if (!users) {
            return res.status(200).json({ message: 'No users found' });
        }
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json(error);
    }
}

export async function getUser(req: Request, res: Response) {
    try {
        const id = z.string().parse(req.params.id);
        if (!id) {
            return res.status(400).json({ message: 'Invalid id' });
        }
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json(error);
    }
}

const userSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string(),
});

export async function createUser(req: Request, res: Response) {
    try {
        const userData = userSchema.parse(req.body);

        const UserExist = await User.findOne({ email: userData.email });
        if (UserExist) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create(userData);
        if (!user) {
            return res.status(500).json({ message: 'Error creating user' });
        }
        res.status(201).json(user);
    } catch (error) {
        res.status(5010).json(error);
    }
}

export async function updateUser(req: Request, res: Response) {
    try {
        const id = z.string().parse(req.params.id);
        if (!id) {
            return res.status(400).json({ message: 'Invalid id' });
        }

        const userData = userSchema.partial().parse(req.body);

        const user = await User.findByIdAndUpdate(id, userData, { new: true });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json(error);
    }
}

export async function deleteUser(req: Request, res: Response) {
    try {
        const id = z.string().parse(req.params.id);
        if (!id) {
            return res.status(400).json({ message: 'Invalid id' });
        }
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json(error);
    }
    
}