import { Test, TestingModule } from '@nestjs/testing';
import { AcademicSessionsController } from './academic-sessions.controller';
import { AcademicSessionsService } from './academic-sessions.service';

describe('AcademicSessionsController', () => {
  let controller: AcademicSessionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AcademicSessionsController],
      providers: [AcademicSessionsService],
    }).compile();

    controller = module.get<AcademicSessionsController>(AcademicSessionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
