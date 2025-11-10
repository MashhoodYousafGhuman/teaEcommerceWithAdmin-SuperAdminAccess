import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

type JwtPayload = {
  sub?: string; // some apps use sub
  id?: string; // some apps use id
  email?: string;
  iat?: number;
  exp?: number;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:'chooseAnyStrongKey',
    });
  }
  async validate(payload: JwtPayload) {
    // Normalize userId from payload {sub} or {id}
    const userId = payload.sub || payload.id;
    return { userId, email: payload.email };
  }
}
