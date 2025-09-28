import { Router, Request, Response }  from "express";

export const router = Router();

router.get('/users', (req: Request, res: Response) => {
    res.send('OK');
});

router.post('/add-user', (req: Request, res: Response) => {
    res.send('OK');
});

router.delete('/delete-user', (req: Request, res: Response) => {
    res.send('OK');
});

router.put('/update-user', (req: Request, res: Response) => {
    res.send('OK');
});