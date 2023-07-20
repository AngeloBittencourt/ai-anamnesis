import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const packageJson = require('../package.json');

  const config = new DocumentBuilder()
    .setTitle(packageJson.title)
    .setDescription(packageJson.description)
    .setVersion(packageJson.version)
    .addTag('caju-mais')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
