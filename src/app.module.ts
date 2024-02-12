import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AiInterfaceModule } from './ai-interface/ai-interface.module'
import { AnamnesisModule } from './anamnesis/anamnesis.module'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { ConsumerModule } from './aws/consumer.module'
import { ProducerModule } from './aws/producer.module'
import { ChoicesModule } from './choices/choices.module'
import { CoursesModule } from './courses/courses.module'
import { PrismaModule } from './database/prisma.module'
import { HealthcheckModule } from './healthcheck/healthcheck.module'
import { LanguagesModule } from './languages/languages.module'
import { PromptsModule } from './prompts/prompt.module'
import { QuestionsModule } from './questions/questions.module'
import { TutorsModule } from './tutors/tutors.module'
import { CoursesModule } from './courses/courses.module'
import { ProducerModule } from './aws/producer.module'
import { ConfigModule } from '@nestjs/config'
import { ConsumerModule } from './aws/consumer.module'
import { AdsModule } from './ads/ads.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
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
    PromptsModule,
    AdsModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
