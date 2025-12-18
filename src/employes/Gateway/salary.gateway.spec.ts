import { Test, TestingModule } from '@nestjs/testing';
import { SalaryGateway } from './salary.gateway';


describe('SalaryGateway', () => {
  let gateway: SalaryGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalaryGateway],
    }).compile();

    gateway = module.get<SalaryGateway>(SalaryGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
