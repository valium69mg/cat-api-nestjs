import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';
import { AuthModule } from 'src/auth/auth.module';
import { Cat } from './cats.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [AuthModule, TypeOrmModule.forFeature([Cat])],
    controllers: [CatsController],
    providers: [CatsService]
})
export class CatsModule {}
