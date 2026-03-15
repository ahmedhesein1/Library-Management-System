import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { BasicStrategy } from 'passport-http';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthStrategy extends PassportStrategy(BasicStrategy) {
  constructor(private readonly configService: ConfigService) {
    super();
  }

  validate(username: string, password: string): boolean {
    const adminUser = this.configService.get<string>('ADMIN_USERNAME');
    const adminPass = this.configService.get<string>('ADMIN_PASSWORD');

    if (username === adminUser && password === adminPass) {
      return true;
    }
    throw new UnauthorizedException('Invalid credentials');
  }
}
