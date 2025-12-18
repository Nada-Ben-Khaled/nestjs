import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Vehicule } from 'src/employes/Vehicule.models';
import { And, MongoRepository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateVehiculeDto } from 'src/employes/CreateVehiculeDto';
import { ObjectId } from 'mongodb';
@Injectable()
export class EmployeService {
  constructor(
    @InjectRepository(Vehicule)
    private readonly vehiculeRepository: MongoRepository<Vehicule>,
  ) {}

  async createuser(data: Partial<CreateVehiculeDto>) {
    try {
      if (!data) {
        throw new NotFoundException();
      }
      /* if ((data.Year $gt 200) && (data.PricePerDay $gt 0)) {
        throw new BadRequestException('vérifier le year et price ');
      }*/
      const usernew = await this.vehiculeRepository.create(data);
      return await this.vehiculeRepository.save(usernew);
    } catch (error) {
      console.log('erreur' + error.message);
      throw new InternalServerErrorException();
    }
  }

  /* async createuser(data: Partial<CreateVehiculeDto>) {
    try {
      if (!data) {
        throw new NotFoundException('Données manquantes');
      }
      if (data.Year >=200 && data.PricePerDay >0) {
        throw new BadRequestException('Rank doit être 1, 2 ou 3');
      }

      const usernew = this.vehiculeRepository.create(data);
      return await this.vehiculeRepository.save(usernew);
    } catch (error) {
      console.log('erreur: ' + error.message);
      throw new InternalServerErrorException();
    }
  }*/

  async findall(): Promise<Vehicule[]> {
    try {
      const user = await this.vehiculeRepository.find();
      if (user.length == 0) throw new NotFoundException();
      return user;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async finonebyid(id: ObjectId): Promise<Vehicule | null> {
    try {
      const user = await this.vehiculeRepository.findOneBy(id);

      if (!user) throw new NotFoundException();

      return user;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async deleteuser(id: ObjectId): Promise<string> {
    try {
      const user = await this.vehiculeRepository.findOneBy(id);
      if (!user) {
        throw new NotFoundException();
      }
      const res = await this.vehiculeRepository.remove(user);

      return 'user deleted';
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async updateuser(id: ObjectId, data: Vehicule): Promise<Vehicule | null> {
    try {
      const user = await this.vehiculeRepository.findOneBy(id);
      if (!user) {
        throw new NotFoundException();
      }
      const res = await this.vehiculeRepository.update(id, data);

      return await this.vehiculeRepository.findOneBy(id);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async Search(Brand: string, Model: string): Promise<Vehicule[] | null> {
    const user = await this.vehiculeRepository.find({ Brand, Model });
    return user;
  }

  async findBy2020(): Promise<Vehicule[]> {
    try {
      const employees = await this.vehiculeRepository.find({
        where: {
          Year: { $gt: 2020 },
        },
      });

      return employees;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async increaseSalary(id: string, percentage: number): Promise<Vehicule> {
    try {
      const employee = await this.vehiculeRepository.findOneBy({
        _id: new ObjectId(id),
      });

      if (!employee) {
        throw new NotFoundException('Employé non trouvé');
      }

      // calcul de l’augmentation
      employee.PricePerDay = employee.PricePerDay * percentage;

      return await this.vehiculeRepository.save(employee);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
/*async sommeSalaires(): Promise<number> {
  try {
    const result = await this.vehiculeRepository.aggregate([
      {
        $match: {
          Available : { : 4000 },
        },
      },
      {
        $group: {
          _id: null,
          totalSalary: { $cout: '$Salary' },
        },
      },
    ]);

    return totalSalary : 0;

  } catch (err) {
    console.error(err);
    throw new InternalServerErrorException(
      'An error occurred while calculating salary sum',
    );
  }
}*/

  /*
  async finduserbyname(FullName: string): Promise<Employe[]> {
    const user = await this.employeeRepository.find({
      where: { FullName: FullName },
    });

    return user;
  }

  async findByRankGreaterOrEqual(numRank: number): Promise<Employe[]> {
    try {
      const employees = await this.employeeRepository.find({
        where: {
          Rank: { $gte: numRank },
        },
      });

      if (employees.length === 0) {
        throw new NotFoundException(`Aucun employé avec un Rank >= ${numRank}`);
      }

      return employees;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  // employe.service.ts
  async salaire(): Promise<number> {
    try {
      const employes = await this.employeeRepository.find({
        where: {
          Salary: { $gt: 4000 },
        },
      });

      const nb = employes.length;
      return nb;
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException(
        'An error occurred while calculating salaries',
      );
    }
  }

  async findSalaryAboveAverage(): Promise<Employe[]> {
    try {
      const employees = await this.employeeRepository.find();

      if (employees.length === 0) {
        throw new NotFoundException('Aucun employé trouvé');
      }

      // 1️⃣ Calcul de la somme des salaires
      let sum = 0;
      for (let i = 0; i < employees.length; i++) {
        sum += employees[i].Salary;
      }

      // 2️⃣ Calcul de la moyenne
      const average = sum / employees.length;

      // 3️⃣ Filtrer les employés dont le salaire > moyenne
      const result: Employe[] = [];
      for (let i = 0; i < employees.length; i++) {
        if (employees[i].Salary > average) {
          result.push(employees[i]);
        }
      }

      if (result.length === 0) {
        throw new NotFoundException(
          'Aucun employé avec un salaire supérieur à la moyenne',
        );
      }

      return result;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
  async increaseSalary(id: string, percentage: number): Promise<Employe> {
    try {
      const employee = await this.employeeRepository.findOneBy({
        _id: new ObjectId(id),
      });

      if (!employee) {
        throw new NotFoundException('Employé non trouvé');
      }

      // calcul de l’augmentation
      employee.Salary = employee.Salary + (employee.Salary * percentage) / 100;

      return await this.employeeRepository.save(employee);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async deleteuser(id: ObjectId): Promise<string> {
    try {
      const user = await this.employeeRepository.findOneBy(id);
      if (!user) {
        throw new NotFoundException();
      }
      const res = await this.employeeRepository.remove(user);

      return 'user deleted';
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async updateuser(id: ObjectId, data: Employe): Promise<Employe | null> {
    try {
      const user = await this.employeeRepository.findOneBy(id);
      if (!user) {
        throw new NotFoundException();
      }
      const res = await this.employeeRepository.update(id, data);

      return await this.employeeRepository.findOneBy(id);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }*/
}
