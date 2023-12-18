import { NestFactory } from '@nestjs/core'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { AppModule } from './app.module'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { ValidationPipe } from '@nestjs/common'

// eslint-disable-next-line @typescript-eslint/no-var-requires
const packageJson = require('../package.json')

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: '127.0.0.1',
      port: Number(process.env.NODE_PORT)
    }
  })

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true
    })
  )

  const config = new DocumentBuilder()
    .setTitle(packageJson.title)
    .setDescription(packageJson.description)
    .setVersion(packageJson.version)
    .addTag('Anamnesis')
    .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, document)

  await app.listen(process.env.NODE_PORT || 3000, () => {
    console.log('Microservice anamnesis start on port', process.env.NODE_PORT || 3000)
  })
}
bootstrap()
