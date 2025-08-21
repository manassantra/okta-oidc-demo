import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  @Get('login')
  @UseGuards(AuthGuard('okta'))
  login() {
    // Redirects to Okta login
  }

  @Get('callback')
  @UseGuards(AuthGuard('okta'))
  callback(@Req() req) {
    // After successful login, req.user will be populated
    return {
      message: 'Logged in via Okta',
      user: req.user,
    };
  }

  @Get('logout')
  logout(@Req() req) {
    req.logout(() => {});
    req.session.destroy(() => {});
    return { message: 'Logged out' };
  }
}
