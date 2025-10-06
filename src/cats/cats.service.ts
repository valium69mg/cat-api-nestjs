// cats.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cat } from './cats.entity';
import { CreateCatDto } from './dto/create-cat.dto';

@Injectable()
export class CatsService {
  constructor(
    @InjectRepository(Cat)
    private readonly catRepository: Repository<Cat>,
  ) {}

  async create(catDto: CreateCatDto): Promise<Cat> {
    const cat = this.catRepository.create(catDto);
    return this.catRepository.save(cat);
  }

  async update(catDto: CreateCatDto, id: string): Promise<void> {
    const result = await this.catRepository.update(id, catDto);
    if (result.affected === 0) {
      throw new NotFoundException('Cat not found');
    }
  }

  async findAll(): Promise<Cat[]> {
    return this.catRepository.find();
  }

  async findById(id: string): Promise<Cat> {
    const cat = await this.catRepository.findOne({ where: { id } });
    if (!cat) throw new NotFoundException('Cat not found');
    return cat;
  }

  async deleteById(id: string): Promise<void> {
    const result = await this.catRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException('Cat not found');
  }
}
