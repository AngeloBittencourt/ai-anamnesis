import { FirestoreController } from './firestore.controller'
import { FirestoreTestService } from './firestore.service'
import { Module, DynamicModule } from '@nestjs/common'
import { Firestore, Settings } from '@google-cloud/firestore'
import { FirestoreOptionsProvider, FirestoreCollectionProviders } from './firestore.providers'

type FirestoreModuleOptions = {
  imports: any[]
  useFactory: (...args: any[]) => Settings
  inject: any[]
}

@Module({})
export class FirestoreModule {
  static forRoot(options: FirestoreModuleOptions): DynamicModule {
    const optionsProvider = {
      provide: FirestoreOptionsProvider,
      useFactory: options.useFactory,
      inject: options.inject
    }
    const dbProvider = {
      provide: `${process.env.DATABASE_FIRESTORE_NAME}`,
      useFactory: (config) => new Firestore(config),
      inject: [FirestoreOptionsProvider]
    }
    const collectionProviders = FirestoreCollectionProviders.map((providerName) => ({
      provide: providerName,
      useFactory: (db) => db.collection(providerName),
      inject: [`${process.env.DATABASE_FIRESTORE_NAME}`]
    }))
    return {
      global: true,
      module: FirestoreModule,
      imports: options.imports,
      providers: [FirestoreTestService, optionsProvider, dbProvider, ...collectionProviders],
      exports: [dbProvider, ...collectionProviders],
      controllers: [FirestoreController]
    }
  }
}
