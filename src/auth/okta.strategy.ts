import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-openidconnect';

@Injectable()
export class OktaStrategy extends PassportStrategy(Strategy, 'okta') {
  constructor() {
    super({
      issuer: process.env.OKTA_ISSUER,
      authorizationURL: `${process.env.OKTA_ISSUER}/v1/authorize`,
      tokenURL: `${process.env.OKTA_ISSUER}/v1/token`,
      userInfoURL: `${process.env.OKTA_ISSUER}/v1/userinfo`,
      clientID: process.env.OKTA_CLIENT_ID,
      clientSecret: process.env.OKTA_CLIENT_SECRET,
      callbackURL: process.env.OKTA_CALLBACK_URL,
      scope: 'openid profile email',
    });
  }

  async validate(issuer: any, sub: any, profile: any, jwtClaims: any, accessToken: any, refreshToken: any) {
    // You can store user info in DB here
    return profile;
  }
}
