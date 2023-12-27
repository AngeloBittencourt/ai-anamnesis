import { TestDocumentDto } from './dto/create-firestore.dto'
import { TestDocument } from './documents/test.document'
import { Injectable, Inject } from '@nestjs/common'
import { CollectionReference } from '@google-cloud/firestore'

@Injectable()
export class FirestoreTestService {
  constructor(
    @Inject(TestDocument.collectionName)
    private testCollection: CollectionReference<TestDocument>
  ) {}

  async create(data): Promise<TestDocument> {
    const docRef = this.testCollection.doc(data)
    await docRef.set({
      name: data.name,
      dueDate: data.dueDate
    })
    const testDoc = await docRef.get()
    const test = testDoc.data()
    return test
  }

  async findAll(): Promise<TestDocument[]> {
    const snapshot = await this.testCollection.get()
    const todos: TestDocument[] = []
    snapshot.forEach((doc) => todos.push(doc.data()))
    return todos
  }
}
