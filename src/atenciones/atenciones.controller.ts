import {
  Controller,
  Get,
  NotFoundException,
  Param,
} from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { AtencionMapper } from './mappers/atencion.mapper';
import { AtencionBffDto } from './dto/atencion-bff.dto';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionMapper: AtencionMapper,
  ) {}

  @Get()
  async findAll(): Promise<AtencionBffDto[]> {
    const atencionesApi = await this.atencionesService.findAll();
    return this.atencionMapper.toBffDtoList(atencionesApi);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AtencionBffDto> {
    const atencionApi = await this.atencionesService.findOne(id);
    if (!atencionApi) {
      throw new NotFoundException(
        `Atención médica con ID ${id} no encontrada.`,
      );
    }
    return this.atencionMapper.toBffDto(atencionApi);
  }
}