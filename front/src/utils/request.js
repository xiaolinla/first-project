// axios 统一封装：集中管理 baseURL、超时、token 请求头
// 后端为 FastAPI（OAuth2 密码模式）：成功直接返回数据，错误通过 HTTP 状态码 + { detail } 表达
import axios from 'axios'
import { ElMessage } from 'element-plus'

// ===== 集中配置（单点修改）=====
const BASE_URL = '/api'
const TIMEOUT = 10000
const TOKEN_KEY = 'token'

// 供外部（如 auth store）统一使用，保证存储键单点维护
export { TOKEN_KEY }

const request = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
})

// 请求拦截器：自动携带 token（后端约定 Authorization: Bearer xxx）
request.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器：成功直接返回数据，错误统一提示
request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // HTTP 401：登录态失效，清除 token 并跳转登录页
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      ElMessage.error(error.response?.data?.detail || '登录已过期，请重新登录')
      window.location.href = '/login'
      return Promise.reject(error)
    }
    ElMessage.error(error.response?.data?.detail || error.message || '网络异常')
    return Promise.reject(error)
  },
)

export default request
