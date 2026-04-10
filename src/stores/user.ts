import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { UserInfo } from '@/entity/user'

export const useUserStore = defineStore('userStore', () => {
  const userInfo = ref<UserInfo>(JSON.parse(localStorage.getItem('userInfo') || '{}'))
  const setUserInfo = (user:UserInfo) => {
    userInfo.value = user
  }
  // const doubleCount = computed(() => count.value * 2)
  // function increment() {
  //   count.value++
  // }

  return { userInfo,setUserInfo }
})
