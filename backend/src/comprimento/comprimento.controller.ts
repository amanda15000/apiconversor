import { Controller, Get, Param, ParseFloatPipe } from '@nestjs/common';
import { ConversorService } from 'src/conversor/conversor.service';

@Controller('comprimento')//Decorator de responsabilidade
export class ComprimentoController {
    constructor(private readonly service:ConversorService){}
    @Get('metros-Para-Km/:valor')
        getKm(@Param('valor', ParseFloatPipe)v:number){
        return{
            resultado:this.service.metrosParaKm(v),
            unidade:'km'

        }; }
}
