// auth.controller.ts
import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(private jwtService: JwtService) {}

  @Post('login')
  async login(@Body() body: { username: string; password: string }) {

    if (body.username !== 'admin' || body.password !== 'password') {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { username: body.username, sub: 1, roles: ['admin'] };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
