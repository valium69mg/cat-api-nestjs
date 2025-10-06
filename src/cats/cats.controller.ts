import { Controller, HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import { Get, Post, Req, Body, Param, Delete, Put } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { CatsService } from './cats.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { RolesGuard } from 'src/guards/roles.guard';

@Controller('cats')
export class CatsController {

    constructor(private catsService: CatsService) {}

    @Get('meow')
    meow() : object {
        return {message: "meow"};
    }

    @Get('bark')
    bark(): object {
        throw new HttpException('Cats do not bark', HttpStatus.FORBIDDEN);
    }

    @Post()
    create(@Body() createCatDto: CreateCatDto) : object {
        this.catsService.create(createCatDto);
        return {message: "Cat created succesfully"}
    }

    @Put('/:id')
    update(@Body() createCatDto: CreateCatDto, @Param('id') id : string) : object {
        this.catsService.update(createCatDto, id);
        return {message: "Cat updated succesfully"}
    }

    @Get("/all")
    getAll() {
        return this.catsService.findAll();
    }

    @Get("/:id")
    getById(@Param('id') id : string) {
        return this.catsService.findById(id);
    }

    @Delete('/:id')
    @Roles(['admin'])
    @UseGuards(JwtAuthGuard, RolesGuard) 
    deleteById(@Param('id') id : string) {
        return this.catsService.deleteById(id);
    }

}
