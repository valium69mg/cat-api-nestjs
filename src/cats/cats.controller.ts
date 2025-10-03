import { Controller, HttpException, HttpStatus } from '@nestjs/common';
import { Get, Post, Req, Body, Param } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { CatsService } from './cats.service';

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

    @Get("/all")
    getAll() {
        return this.catsService.findAll();
    }

    @Get("/:id")
    getById(@Param('id') id : string) {
        return this.catsService.findById(id);
    }
}
