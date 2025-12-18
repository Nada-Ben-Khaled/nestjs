import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployesModule } from './employes/employes.module';
import { EmployeService } from './service/employe/employe.service';
import { Vehicule } from './employes/Vehicule.models';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      serveRoot: '/Gateway',
    }),
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'locationA',
      entities: [Vehicule],
      synchronize: true,
    }),
    EmployesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
