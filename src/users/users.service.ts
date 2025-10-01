import { BadRequestException, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthStrategy, User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user-dto';
import bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async createUser(createUserDto: CreateUserDto) {
    try {
      // 1. Validação básica de senha
      if (!createUserDto.password || createUserDto.password.length < 8) {
        throw new BadRequestException(
          'Password must be at least 8 characters long.',
        );
      }

      // 2. Checar se usuário já existe
      const existingUser = await this.userRepository.findOne({
        where: { username: createUserDto.username },
      });
      if (existingUser) {
        throw new BadRequestException('Username already exists.');
      }

      // 3. Hash password
      const hashedPassword = await bcrypt.hash(createUserDto.password, 12); // salt maior = mais seguro

      // 4. Criar usuário
      const user = this.userRepository.create({
        username: createUserDto.username,
        password: hashedPassword,
        authStrategy: AuthStrategy.LOCAL,
      });

      // 5. Salvar no DB
      const savedUser = await this.userRepository.save(user);

      // 6. Remover senha do retorno
      const { password, ...result } = savedUser;

      // 7. Log de sucesso
      this.logger.log(`User created: ${savedUser.id}`);

      // 8. Retorno
      return result;
    } catch (error) {
      // Log de erro
      this.logger.error(`Failed to create user: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Could not create user');
    }
  }
}
