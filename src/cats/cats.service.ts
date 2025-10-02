import { Cat } from "./interfaces/cat-interface"
import { Injectable } from "@nestjs/common";

@Injectable()
export class CatsService {
    private cats: Cat[] = [] 

    create(cat: Cat) {
        this.cats.push(cat);
    }

    async findAll(): Promise<Cat[]> {
        return this.cats;
    }
}