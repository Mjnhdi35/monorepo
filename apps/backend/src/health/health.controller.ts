import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  // Liveness only: no dependencies. Add a terminus-based /ready once there is a database.
  @Get()
  check(): { status: 'ok' } {
    return { status: 'ok' };
  }
}
