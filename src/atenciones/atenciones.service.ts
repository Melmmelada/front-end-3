import {
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApiDto } from './dto/atencion-api.dto';

@Injectable()
export class AtencionesService {
  private readonly baseUrl = 'http://localhost:3001/api/atenciones';

  async findAll(): Promise<AtencionApiDto[]> {
    try {
      const response = await axios.get<AtencionApiDto[]>(this.baseUrl);
      return response.data;
    } catch (error) {
      throw new InternalServerErrorException(
        'No fue posible obtener las atenciones desde el servicio hospitalario.',
      );
    }
  }

  async findOne(id: string): Promise<AtencionApiDto | null> {
    try {
      const response = await axios.get<AtencionApiDto>(
        `${this.baseUrl}/${id}`,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      throw new InternalServerErrorException(
        'No fue posible consultar el detalle de la atención en el servicio hospitalario.',
      );
    }
  }
}