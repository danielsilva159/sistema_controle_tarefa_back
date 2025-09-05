import jwt  from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import NotAuthorization from '../errors/Notauthorization';

const SECRET = process.env.JWT_SECRET || 'segredo';

export interface AuthRequest extends Request {
  usuario?: any;
}


export default function JWT(request: AuthRequest, response: Response, next: NextFunction){

  const authHeader = request.headers.authorization;
  
  if(!authHeader){
    throw new NotAuthorization('Não autorizado')
  }

  const [, token] = authHeader.split(' ');

  if (!token) {
    return response.status(401).json({ erro: 'Token inválido' });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    console.log(decoded);
    
    request.usuario = decoded;
    next();
  } catch (err) {
    return response.status(401).json({ erro: 'Token expirado ou inválido' });
  }
}