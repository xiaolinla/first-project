// 登录相关接口（FastAPI OAuth2 密码模式）
import request from '@/utils/request'

/**
 * 账号密码登录：后端接收表单数据（x-www-form-urlencoded）
 * @param {{ username: string, password: string }} data
 * @returns {Promise<{ access_token: string, token_type: string }>}
 */
export function loginApi(data) {
  const form = new URLSearchParams()
  form.append('username', data.username)
  form.append('password', data.password)
  return request.post('/login', form)
}

/**
 * 退出登录：将 token 加入后端黑名单，使其立即失效
 * @returns {Promise<{ msg: string }>}
 */
export function logoutApi() {
  return request.post('/logout')
}
