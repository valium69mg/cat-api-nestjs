import { CreateCatDto } from "./dto/create-cat.dto";
import { Cat } from "./interfaces/cat-interface"
import { HttpException, Injectable, HttpStatus } from "@nestjs/common";

@Injectable()
export class CatsService {
    private cats: Cat[] = [] 

    create(catDto: CreateCatDto) {
        let cat = {
            ...catDto,
            id: Date.now().toString()
        }
        this.cats.push(cat);
    }

    async findAll(): Promise<Cat[]> {
        return this.cats;
    }

    async findById(id : string): Promise<Cat | null> {
        let cat = this.cats.find(c => c.id === id);
        if (cat !== undefined) {
            return cat;
        }
        throw new HttpException('Cat not found', HttpStatus.NOT_FOUND);     
    }

    async deleteById(id: string): Promise<void> {
    const index = this.cats.findIndex(c => c.id === id);
    
    if (index !== -1) {
        this.cats.splice(index, 1); // remove the cat from the array
        return;
    }

    throw new HttpException('Cat not found', HttpStatus.NOT_FOUND);
    }

}


