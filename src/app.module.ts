import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsModule } from './students/students.module';
import { TeachersModule } from './teachers/teachers.module';
import { AdminModule } from './admin/admin.module';
import { ClassesModule } from './classes/classes.module';
import { ParentsModule } from './parents/parents.module';
import { ScoresModule } from './scores/scores.module';
import { ResultModule } from './result/result.module';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { EnrolmentsModule } from './enrolments/enrolments.module';
import { TeacherAssignmentsModule } from './teacher-assignments/teacher-assignments.module';
import { AcademicSessionsModule } from './academic-sessions/academic-sessions.module';

@Module({
  imports: [StudentsModule, TeachersModule, AdminModule, ClassesModule, ParentsModule, ScoresModule, ResultModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: async (configservice:ConfigService)=>({
        uri: configservice.get<string>('MONGODB_URI')
      })
    }),

    UsersModule,

    AuthModule,

    EnrolmentsModule,

    TeacherAssignmentsModule,

    AcademicSessionsModule
  ],


  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
