import { MongoClient } from 'mongodb'

const uri = 'mongodb+srv://quoctichle_db_user:UcN6gccnNSpukLWf@cluster0.hwrtikw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const client = new MongoClient(uri)

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    await client.connect()
    const db = client.db('test') // Đổi tên db nếu cần
    const collection = db.collection('userTable') // Đổi tên collection nếu cần
    // Chỉ lưu các trường cần thiết từ bảng
    const doc = {
      playCode: body.playCode,
      name: body.name,
      linkFb: body.linkFb,
      email: body.email,
      name_award: body.name_award,
      fbLink: body.fbLink,
      status: body.status
    }
    const result = await collection.insertOne(doc)
    return { success: true, insertedId: result.insertedId }
  } catch (e) {
    return { success: false, error: e.message }
  } finally {
    await client.close()
  }
})
