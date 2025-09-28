import { Router, Request, Response }  from "express";
import { getAllUsers, createUser, deleteUser, updateUser, getUser } from '../controller/users';

export const router = Router();

router.get('/users', (req: Request, res: Response) => {
    getAllUsers(req, res);
});

router.post('/add-user', (req: Request, res: Response) => {
    createUser(req, res);
});

router.delete('/delete-user/:id', (req: Request, res: Response) => {
    deleteUser(req, res);
});

router.put('/update-user/:id', (req: Request, res: Response) => {
    updateUser(req, res);
});

router.get('/user/:id', (req: Request, res: Response) => {
    getUser(req, res);
});