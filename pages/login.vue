<template>
  <div class="login-bg">
    <div class="login-card">
      <h2>Đăng nhập hệ thống</h2>
      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label>Email</label>
          <input v-model="email" type="email" required placeholder="Nhập email..." />
        </div>
        <div class="input-group">
          <label>Mật khẩu</label>
          <input v-model="password" type="password" required placeholder="Nhập mật khẩu..." />
        </div>
        <div v-if="error" class="error">{{ error }}</div>
        <button type="submit" class="login-btn">Đăng nhập</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

// Khi vào trang login, xóa trạng thái đăng nhập cũ (nếu có)
onMounted(() => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('currentEmail')
})

const validAccounts = [
  { email: 'admin@sunshine.com', password: 'sunshinetelecom@' },
  { email: 'admin1@sunshine.com', password: 'sunshinetelecom@' }
]

function handleLogin() {
  const found = validAccounts.find(acc => acc.email === email.value && acc.password === password.value)
  if (found) {
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('currentEmail', email.value)
    router.push('/home')
  } else {
    error.value = 'Sai email hoặc mật khẩu!'
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700&display=swap');
.login-bg {
  min-height: 100vh;
  background: linear-gradient(120deg, #e0eafc 0%, #cfdef3 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.18);
  padding: 38px 32px 32px 32px;
  min-width: 340px;
  max-width: 370px;
  width: 100%;
  font-family: 'Montserrat', Arial, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.login-card h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #009879;
  margin-bottom: 28px;
  letter-spacing: 1px;
  text-align: center;
}
.input-group {
  width: 100%;
  margin-bottom: 18px;
}
.input-group label {
  display: block;
  margin-bottom: 7px;
  font-weight: 600;
  color: #333;
  letter-spacing: 0.2px;
}
.input-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1.5px solid #b2bec3;
  border-radius: 7px;
  font-size: 1rem;
  font-family: 'Montserrat', Arial, sans-serif;
  transition: border 0.2s;
  background: #f8fafc;
}
.input-group input:focus {
  border: 1.5px solid #009879;
  outline: none;
  background: #fff;
}
.error {
  color: #b30000;
  margin-bottom: 12px;
  text-align: center;
  font-size: 1rem;
  font-weight: 600;
}
.login-btn {
  width: 100%;
  padding: 12px 0;
  background: linear-gradient(90deg, #009879 60%, #00b894 100%);
  color: #fff;
  border: none;
  border-radius: 7px;
  font-size: 1.08rem;
  font-weight: bold;
  letter-spacing: 0.5px;
  cursor: pointer;
  margin-top: 8px;
  box-shadow: 0 2px 8px 0 rgba(0,0,0,0.07);
  transition: background 0.2s, box-shadow 0.2s;
}
.login-btn:hover {
  background: linear-gradient(90deg, #00b894 60%, #009879 100%);
  box-shadow: 0 4px 16px 0 rgba(0,0,0,0.13);
}
</style>
