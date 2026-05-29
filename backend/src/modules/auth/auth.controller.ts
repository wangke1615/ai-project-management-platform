import { Controller, Post, Body, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { LoginDto, RegisterDto } from "./dto/login.dto";
import { LocalAuthGuard } from "../../common/guards/jwt-auth.guard";

@ApiTags("认证")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  @ApiOperation({ summary: "用户登录" })
  @UseGuards(LocalAuthGuard)
  async login(@Body() dto: LoginDto) { return this.authService.login(dto as any); }

  @Post("register")
  @ApiOperation({ summary: "用户注册" })
  async register(@Body() dto: RegisterDto) { return this.authService.register(dto); }
}
