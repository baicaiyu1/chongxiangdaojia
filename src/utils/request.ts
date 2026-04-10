import router from '@/router/index'
import axios from 'axios'
import { ElLoading, ElMessage } from 'element-plus'

let loadingInstance: ReturnType<typeof ElLoading.service> | null = null
let requestCount = 0

// 显示 loading
const showLoading = () => {
  if (requestCount === 0) {
    loadingInstance = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.7)'
    })
  }
  requestCount++
}

// 关闭 loading
const closeLoading = () => {
  requestCount--
  if (requestCount === 0 && loadingInstance) {
    loadingInstance.close()
  }
}

const service = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 15000
})

// 请求拦截
service.interceptors.request.use(config => {
  // 开启 loading
  showLoading()

  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, err => {
  closeLoading()
  return Promise.reject(err)
})

// 响应拦截
service.interceptors.response.use(res => {
  closeLoading()

  const { code, data, msg } = res.data
  if (code === 200) {
    return data
  } else {
    ElMessage.error(msg || '请求失败')
    return Promise.reject(msg)
  }
}, err => {
  closeLoading()

  const status = err.response?.status
  const errMsg = {
    400: '请求参数错误',
    401: '登录已过期，请重新登录',
    403: '无权限访问',
    404: '接口不存在',
    500: '服务器异常'
  }

  // 登录过期
  if (status === 401) {
    localStorage.removeItem('token')
    router.push({ name: 'Login' })
    console.log("401-------------------------------------------------------------------");
    
  }
  
  ElMessage.error(errMsg[status as keyof typeof errMsg] || '网络异常')
  return Promise.reject(err)
})

export default service