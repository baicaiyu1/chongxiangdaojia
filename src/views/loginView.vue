<template>
  <div class="login-box">
    <div class="login-form-box">
      <div class="login-form-title">
        <h2>登录</h2>
      </div>
      <div class="login-form-content">
        <el-form :model="form" label-width="auto" style="max-width: 600px">
          <el-form-item label="账 号">
            <el-input v-model="form.username" />
          </el-form-item>
          <el-form-item label="密 码">
            <el-input v-model="form.password" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" style="width: 40%;margin: 0 auto;background-color: #5a4b4b;"
              @click="onSubmit">登录</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { login } from '@/api/login'
import router from '@/router/index'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()

import { reactive } from 'vue'

// do not use same name with ref
const form = reactive({
  username: '',
  password: ''
})

const onSubmit = async () => {
  console.log(form)
  const result = await login(form)
  if (result.code === 1) {
    localStorage.setItem('token', result.token)
    router.push({ name: 'Index' })
    userStore.setUserInfo(result.user[0])
    localStorage.setItem('userInfo', JSON.stringify(result.user[0]))
    console.log(userStore.userInfo);
    ElMessage.success('登录成功')
  } else {
    ElMessage.error(result.msg || '登录失败')
  }
}
// localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6IjE4MjQyMTQxMTc5IiwiaWQiOjEsImlhdCI6MTc3NTU3NTY5MiwiZXhwIjoxNzc1NTc5MjkyfQ.s3clEACEini2adGzrayu02G9jT3FnpcU0xMdbyWmNAA')
// router.push({ name: 'Index' })

</script>
<style scoped>
.login-box {
  width: 100%;
  height: 100vh;
  background-image: url('/image/bg1.jpeg');
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  position: relative;

  .login-form-box {
    width: 400px;
    height: 200px;
    background-color: #fff;
    border-radius: 12px;
    padding: 20px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, 20%);

    .login-form-title {
      color: #000000;
      text-align: center;
      width: 100%;
      height: 50px;
    }

    .login-form-content {
      color: #000000;
      width: 80%;
      margin: 0 auto;
    }
  }
}
</style>s
