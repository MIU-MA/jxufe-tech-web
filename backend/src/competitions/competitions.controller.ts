import { Controller, Get, Header } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { CompetitionsService } from "./competitions.service";

@ApiTags("竞赛资源")
@Controller("api/competitions")
export class CompetitionsController {
  constructor(private readonly competitionsService: CompetitionsService) {}

  @Get()
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "获取当前开放竞赛" })
  list() {
    return this.competitionsService.list();
  }
}
