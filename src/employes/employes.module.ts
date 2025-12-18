import { Module } from '@nestjs/common';
import { UserControllerController } from './user-controller.controller';
import { EmployeService } from 'src/service/employe/employe.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehicule } from './Vehicule.models';


@Module({
  imports: [TypeOrmModule.forFeature([Vehicule])],
  controllers: [UserControllerController],
  providers: [EmployeService],
})
export class EmployesModule {}
