import { MongoClient } from 'mongodb'

const uri = 'mongodb+srv://quoctichle_db_user:UcN6gccnNSpukLWf@cluster0.hwrtikw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
const client = new MongoClient(uri)

export default defineEventHandler(async (event) => {
  try {
    await client.connect()
    const db = client.db('test') // Đổi tên db nếu cần
    const collection = db.collection('testCollection') // Đổi tên collection nếu cần
    // Ví dụ: lấy tất cả dữ liệu
    const data = await collection.find({}).toArray()
    return { success: true, data }
  } catch (e) {
    return { success: false, error: e.message }
  } finally {
    await client.close()
  }
})
