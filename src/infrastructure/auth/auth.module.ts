import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthStrategy } from './auth.strategy';
import { AuthGuard } from './auth.guard';

@Module({
  imports: [PassportModule],
  providers: [AuthStrategy, AuthGuard],
  exports: [AuthGuard],
})
export class AuthModule {}
