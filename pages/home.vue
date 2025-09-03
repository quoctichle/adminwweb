<template>
  <div>
    <button @click="logout" style="position: absolute; top: 18px; right: 32px; background: #b30000; color: #fff; border: none; border-radius: 5px; padding: 8px 18px; font-weight: bold; cursor: pointer;">Đăng xuất</button>
    <h1>TRI ÂN KHÁCH HÀNG QUÝ 3</h1>
    <div v-if="loading">Đang tải...</div>
    <div v-if="error" style="color:red">Lỗi: {{ error }}</div>
  <button v-if="currentEmail === 'admin@sunshine.com'" @click="showUpload = !showUpload" style="margin-bottom: 12px">Nhập link nguồn</button>
  <input v-if="showUpload && currentEmail === 'admin@sunshine.com'" type="file" accept=".xlsx,.xls" @change="handleFileUpload" style="margin-bottom: 16px" />
    <table v-if="result && result.result && result.result.userMergeDataList" class="styled-table">
      <thead>
        <tr>
          <th>Mã dự thưởng</th>
          <th>ID</th>
          <th>Tên FB</th>
          <th>Email</th>
          <th>Giải thưởng</th>
          <th>Link nguồn</th>
          <th>Trạng thái</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, idx) in result.result.userMergeDataList" :key="item.id" :class="{ 'odd-row': idx % 2 === 1 }">
          <td>{{ item.playCode }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.linkFb }}</td>
          <td>{{ item.email }}</td>
          <td>{{ item.name_award }}</td>
          <td>
            <span v-if="fbLinks[idx]">
              <a :href="fbLinks[idx]" target="_blank" rel="noopener noreferrer">{{ fbLinks[idx] }}</a>
            </span>
          </td>
          <td>
            <select v-model="statusList[idx]" :class="statusList[idx] === 'Đủ bước' ? 'status-ok' : 'status-missing'">
              <option value="Đủ bước">Đủ bước</option>
              <option value="Thiếu bước">Thiếu bước</option>
            </select>
          </td>
        </tr>
      </tbody>
    </table>
    <pre v-else-if="result">{{ result }}</pre>
  </div>
</template>
<script setup>
function logout() {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('currentEmail')
  window.location.href = '/login'
}
const statusList = ref([])
import * as XLSX from 'xlsx'
const showUpload = ref(false)

function handleFileUpload(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (evt) => {
    const data = new Uint8Array(evt.target.result)
    const workbook = XLSX.read(data, { type: 'array' })
    const sheet = workbook.Sheets[workbook.SheetNames[0]]
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 })
    // Tìm cột mã dự thưởng và link nguồn
    const header = rows[0]
    const codeIdx = header.findIndex(h => h.toLowerCase().includes('mã dự thưởng') || h.toLowerCase().includes('playcode'))
    const linkIdx = header.findIndex(h => h.toLowerCase().includes('link nguồn'))
    if (codeIdx === -1 || linkIdx === -1) return alert('File phải có cột "Mã dự thưởng" và "Link nguồn"')
    const map = {}
    for (let i = 1; i < rows.length; i++) {
      const code = rows[i][codeIdx]
      const link = rows[i][linkIdx]
      if (code) map[code] = link
    }
    // Gán link nguồn vào fbLinks theo mã dự thưởng
    if (result.value && result.value.result && result.value.result.userMergeDataList) {
      result.value.result.userMergeDataList.forEach((item, idx) => {
        fbLinks.value[idx] = map[item.playCode] || ''
      })
    }
    showUpload.value = false
  }
  reader.readAsArrayBuffer(file)
}
import { ref, onMounted } from 'vue'
const fbLinks = ref([])
const result = ref(null)
const error = ref(null)
const loading = ref(false)
  const currentEmail = ref(localStorage.getItem('currentEmail') || '')

onMounted(async () => {
  loading.value = true
  error.value = null
  result.value = null
  try {
    // Lấy dữ liệu bảng từ API gốc
    const res = await fetch('/api/userFilter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        page_no: 0,
        page_size: 1000,
        value: null,
        bodyFilter: [
          {
            query_by: 'event_id',
            value: 17
          }
        ]
      })
    })
    if (!res.ok) throw new Error('Status: ' + res.status)
    const rawText = await res.text()
    try {
      result.value = JSON.parse(rawText)
    } catch (e) {
      result.value = rawText
    }

    // Lấy dữ liệu link nguồn từ MongoDB
    const mongoRes = await fetch('/api/getUserLinks')
    const mongoData = await mongoRes.json()
    if (mongoData.success && result.value && result.value.result && result.value.result.userMergeDataList) {
      // Map fbLinks theo playCode
      const linkMap = {}
      for (const row of mongoData.data) {
        if (row.playCode && row.fbLink) linkMap[row.playCode] = row.fbLink
      }
      result.value.result.userMergeDataList.forEach((item, idx) => {
        fbLinks.value[idx] = linkMap[item.playCode] || ''
      })
    }
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>
<style>
.status-ok {
  background: #d1f7c4 !important;
  color: #1a5d1a;
  font-weight: bold;
}
.status-missing {
  background: #ffeaea !important;
  color: #b30000;
  font-weight: bold;
}
.styled-table {
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 1rem;
  min-width: 900px;
  width: 100%;
  background: #fff;
  box-shadow: 0 0 10px #e0e0e0;
}
.styled-table th, .styled-table td {
  border: 2px solid #009879;
  padding: 10px 14px;
  text-align: center;
  background: #fff;
}
.styled-table thead th {
  background: linear-gradient(90deg, #009879 60%, #00b894 100%);
  color: #fff;
  font-weight: bold;
  border-bottom: 4px solid #007a63;
  font-size: 1.08rem;
  letter-spacing: 0.5px;
}
.styled-table thead tr {
  border: none;
}
.styled-table tbody tr {
  background-color: #f9f9f9;
  transition: background 0.2s;
}
.styled-table tbody tr.odd-row {
  background-color: #e3f6ff;
}
.styled-table tbody tr:hover {
  background-color: #d1e7dd;
}
</style>
