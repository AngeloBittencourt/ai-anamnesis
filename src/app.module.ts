import { FirestoreModule } from './firestore/firestore.module'
import { PromptsModule } from './prompts/prompt.module'
import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { HealthcheckModule } from './healthcheck/healthcheck.module'
import { AnamnesisModule } from './anamnesis/anamnesis.module'
import { PrismaModule } from './database/prisma.module'
import { AiInterfaceModule } from './ai-interface/ai-interface.module'
import { LanguagesModule } from './languages/languages.module'
import { QuestionsModule } from './questions/questions.module'
import { ChoicesModule } from './choices/choices.module'
import { TutorsModule } from './tutors/tutors.module'
import { CoursesModule } from './courses/courses.module'
import { ProducerModule } from './aws/producer.module'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { ConsumerModule } from './aws/consumer.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    FirestoreModule.forRoot({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        keyFilename: configService.get('SA_KEY')
      }),
      inject: [ConfigService]
    }),
    HealthcheckModule,
    AnamnesisModule,
    PrismaModule,
    AiInterfaceModule,
    LanguagesModule,
    QuestionsModule,
    ChoicesModule,
    TutorsModule,
    CoursesModule,
    ProducerModule,
    ConsumerModule,
    PromptsModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
