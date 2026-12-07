// 登录态管理：token 持久化到 localStorage，刷新不丢失
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { TOKEN_KEY } from '@/utils/request'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY) || '')

  function setToken(value) {
    token.value = value
    localStorage.setItem(TOKEN_KEY, value)
  }

  function clearToken() {
    token.value = ''
    localStorage.removeItem(TOKEN_KEY)
  }

  return { token, setToken, clearToken }
})
