import { NextFunction, Request, Response } from 'express';
import authService from '../services/auth.service';
import { logger } from '../utils/logger';

class AuthController{
async registrarUsuario(req: Request, res: Response, next: NextFunction) {
  
  const { name, mail, password } = req.body;
  try {
    const result = await authService.registrar(name, mail, password);
    res.status(201).json(result);
  } catch (err: any) {
    next(err)
  }
}

async loginUsuario(req: Request, res: Response, next: NextFunction) {
  const { email, senha } = req.body;
  try {
    const result = await authService.login(email, senha);
    res.json(result);
  } catch (err: any) {
    next(err)
    
    
  }
}
}

export default new AuthController();
