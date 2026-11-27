import { Injectable } from '@nestjs/common';
import { AtencionApiDto } from '../dto/atencion-api.dto';
import { AtencionBffDto } from '../dto/atencion-bff.dto';

@Injectable()
export class AtencionMapper {
  toBffDto(apiData: AtencionApiDto): AtencionBffDto {
    return {
      id: apiData.id,
      paciente: this.formatearNombre(
        apiData.pacienteNombre,
        apiData.pacienteApellido,
      ),
      medico: this.formatearNombre(
        apiData.medicoNombre,
        apiData.medicoApellido,
      ),
      especialidad: apiData.especialidad.toLowerCase(),
      fechaHora: apiData.fechaHora,
      prevision: apiData.prevision,
      copago: this.calcularCopago(apiData.valorConsulta, apiData.prevision),
      estado: apiData.estado,
    };
  }

  toBffDtoList(apiList: AtencionApiDto[]): AtencionBffDto[] {
    return apiList.map((item) => this.toBffDto(item));
  }

  private formatearNombre(nombre: string, apellido: string): string {
    const inicial = nombre.trim().charAt(0).toUpperCase();
    return `${inicial}. ${apellido.trim()}`;
  }

  private calcularCopago(valorConsulta: number, prevision: string): number {
    switch (prevision.toUpperCase()) {
      case 'FONASA':
        return Math.round(valorConsulta * 0.2);
      case 'ISAPRE':
        return Math.round(valorConsulta * 0.3);
      case 'PARTICULAR':
      default:
        return valorConsulta;
    }
  }
}