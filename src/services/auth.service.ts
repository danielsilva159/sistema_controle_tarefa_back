import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { gerarToken } from '../utils/jwt';
import BadRequest from '../errors/badRequest';

class AuthService{
  prisma = new PrismaClient();
 async registrar(nome: string, mail: string, senha: string) {
  const existe = await this.prisma.usuario.findFirst({ where: { email: mail } });
  
  if (existe) throw new BadRequest('Usuário já existe na base')

  const hash = await bcrypt.hash(senha, 10);
  const novoUsuario = await this.prisma.usuario.create({
    data: { nome, email: mail, senha: hash },
  });

  const token = gerarToken({ id: novoUsuario.id, email: novoUsuario.email });
  return { usuario: novoUsuario, token };
}

 async login(email: string, senha: string) {
  const usuario = await this.prisma.usuario.findUnique({ where: { email } });
  if (!usuario) {
    throw new Error('Usuário ou senha inválidos');
  }
  const user = {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email
  }
  const senhaConfere = await bcrypt.compare(senha, usuario.senha);
  if (!senhaConfere) throw new Error('Usuário ou senha inválidos');
  const token = gerarToken({ id: usuario.id, email: usuario.email });
  return { user, token };
}
}

export default new AuthService();