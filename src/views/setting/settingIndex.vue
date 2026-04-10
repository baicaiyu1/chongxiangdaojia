<template>
  <div class="setting-box">
    <div class="setting-body">
      <div class="setting-body-main">
        <div class="setting-body-userImg">
          <img :src="userStore.userInfo.head_img" alt="">
        </div>
        <div class="setting-body-userInfo">
          <div class="setting-body-userName">
            {{ userStore.userInfo.shop_name }}
          </div>
          <div class="setting-body-userEmail">
            {{ userStore.userInfo.email }}
          </div>
        </div>
      </div>
      <div class="setting-body-util">
        <el-button type="primary" size="small" @click="isShowUserInfoDialog = true">
          个人设置
        </el-button>
        <el-button type="primary" size="small" v-if="isAdmin" @click="isShowAddUserDialog = true">
          添加用户
        </el-button>
        <el-button @click="onDeleteUserList" type="danger" size="small" v-if="isAdmin">
          删除用户
        </el-button>
      </div>
    </div>
    <div class="setting-body-userList">
      <el-table ref="userListTableRef" :data="userList" style="width: 100%" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" v-if="isAdmin" />
        <el-table-column label="头像" width="100">
          <template #default="scope">
            <img style="width: 50px; height: 50px; border-radius: 50%;" :src="scope.row.head_img" alt="">
          </template>
        </el-table-column>
        <el-table-column prop="user_name" label="用户名" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="shop_name" label="店名" />
        <el-table-column prop="adres" label="地址" />
      </el-table>
    </div>
  </div>

  <!-- 个人用户弹窗 -->
  <el-dialog v-model="isShowUserInfoDialog" title="个人设置" width="500" align-center>
    <div>
      <el-form :model="userInfoList" label-width="auto" style="max-width: 600px">
        <el-form-item label="店名">
          <el-input v-model="userInfoList.shop_name" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="userInfoList.email" />
        </el-form-item>
        <el-form-item label="头像">
          <el-upload class="avatar-uploader" :action="uploadUrl" :show-file-list="false"
            :on-success="handleUploadHeadImgClick" name="head_img" :headers="uploadHeaders">
            <img v-if="userInfoList.head_img" :src="userInfoList.head_img" alt=""
              style="width: 50px; height: 50px; border-radius: 50%; margin-left: 10px;">
            <el-button type="primary" v-else size="small">点击上传</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="userInfoList.adres" />
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="userInfoList.user_name" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="userInfoList.password" type="password" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="isShowUserInfoDialog = false">取消</el-button>
        <el-button type="primary" @click="onUserInfoSubmit">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 添加用户弹窗 -->
  <el-dialog v-model="isShowAddUserDialog" title="添加用户" width="500" align-center>
    <div>
      <el-form :model="addUserList" label-width="auto" style="max-width: 600px">
        <el-form-item label="店名">
          <el-input v-model="addUserList.shopName" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="addUserList.email" />
        </el-form-item>
        <el-form-item label="头像">
          <el-upload class="avatar-uploader" :action="uploadUrl" :show-file-list="false"
            :on-success="handleAddUserUploadImgClick" name="head_img" :headers="uploadHeaders">
            <img v-if="addUserList.headImg" :src="addUserList.headImg" alt=""
              style="width: 50px; height: 50px; border-radius: 50%; margin-left: 10px;">
            <el-button type="primary" v-else size="small">点击上传</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="addUserList.adres" />
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="addUserList.userName" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="addUserList.password" type="password" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="isShowAddUserDialog = false">取消</el-button>
        <el-button type="primary" @click="onAddUserSubmit">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user';
import { AddUser } from '@/entity/user';
const isShowUserInfoDialog = ref(false)
import { updateUser, getUserList, deleteUser, addUser } from '@/api/user';
const userStore = useUserStore();
console.log(userStore.userInfo);
// 是否是管理员
const isAdmin = ref(userStore.userInfo.status === 2)
//用户列表
const userList = ref([])
// 获取用户列表
const getUser = async () => {
  const result = await getUserList()
  const data = result.filter(item => item.id != userStore.userInfo.id)
  userList.value = data
}
// 初始化获取用户列表
getUser()

// 选中的用户行
const userListTableRef = ref(null)
// 选中的用户行列表
const selectedUserListRows = ref([])
// 处理选中事件
const handleSelectionChange = (val: User[]) => {
  selectedUserListRows.value = val.map(item => item.id);
}


// 个人设置表单
const userInfoList = reactive({
  shop_name: userStore.userInfo.shop_name,
  email: userStore.userInfo.email,
  head_img: userStore.userInfo.head_img,
  status: userStore.userInfo.status,
  id: userStore.userInfo.id,
  adres: userStore.userInfo.adres,
  user_name: userStore.userInfo.user_name,
  password: userStore.userInfo.password
})
// 上传头像
// 上传地址
const uploadUrl = ref('http://localhost:3000/user/uploadHeadImg')
const uploadHeaders = computed(() => {
  const token = localStorage.getItem('token')
  return {
    Authorization: `Bearer ${token}` // 格式必须和后端一致
  }
})
const handleUploadHeadImgClick = (res: any) => {
  if (res.code == 200) {
    userInfoList.head_img = res.data
    ElMessage.success("上传成功")
  } else {
    ElMessage.error("上传失败")
  }
}
// 提交个人设置
const onUserInfoSubmit = async () => {
  console.log(userInfoList);
  if (userInfoList.password === '' || userInfoList.password === null || userInfoList.password.length === 0) {
    ElMessage.error("请输入密码")
    return
  }
  const result = await updateUser(userInfoList)
  if (result.changedRows === 1) {
    ElMessage.success("更新成功")
    userInfoList.password = ''
    await userStore.setUserInfo(userInfoList)
  } else {
    ElMessage.error("更新失败")
  }
  isShowUserInfoDialog.value = false
}

// 删除用户
const onDeleteUserList = async () => {
  if (selectedUserListRows.value.length === 0) {
    ElMessage.error("请选择要删除的用户")
    return
  }
  const data = [...selectedUserListRows.value]
  const result = await deleteUser(data)
  console.log(result);
  if (result.code == 0) {
    ElMessage.error(result.msg)
    return
  }
  if (result.affectedRows === data.length) {
    ElMessage.success("删除成功")
    getUser()
  } else {
    ElMessage.error("删除失败")
  }
}

// 添加用户表单
const addUserList = reactive<AddUser>({
  userName: '',
  password: '',
  adres: '',
  shopName: '',
  headImg: '',
  email: ''
})
// 添加用户弹窗
const isShowAddUserDialog = ref(false)
// 上传添加用户头像
const handleAddUserUploadImgClick = (res: any) => {
  if (res.code == 200) {
    addUserList.headImg = res.data
    ElMessage.success("上传成功")
  } else {
    ElMessage.error("上传失败")
  }
}
// 提交添加用户事件
const onAddUserSubmit = async () => {
  const result = await addUser(addUserList)
  if (result.affectedRows === 1) {
    ElMessage.success("添加成功")
    addUserList.password = ''
    addUserList.headImg = ''
    addUserList.email = ''
    addUserList.shopName = ''
    addUserList.adres = ''
    addUserList.userName = ''
    isShowAddUserDialog.value = false
    getUser()
  } else {
    ElMessage.error("添加失败")
  }
}
</script>

<style scoped lang="scss">
.setting-box {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  .setting-body {
    width: 80%;
    height: 30%;
    background-color: #fff;
    margin: 0 auto;
    margin-top: 55px;
    border-radius: 12px;

    .setting-body-main {
      width: 100%;
      height: 80%;
      border-radius: 12px 12px 0 0;
      background: linear-gradient(90deg, #a855f7, #ec4899);
      display: flex;
      align-items: center;

      .setting-body-userImg {
        width: 20%;
        height: 80%;
        border-radius: 50%;
        display: flex;
        justify-content: center;

        img {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          animation: rotate 10s linear infinite;
          transform-origin: center center;

          @keyframes rotate {
            0% {
              transform: rotate(0deg);
            }

            100% {
              transform: rotate(360deg);
            }
          }
        }
      }

      .setting-body-userInfo {
        // width: 20%;
        // height: 80%;
        // line-height: 80px;

        div {
          // font-size: 14px;
          color: #fff;
        }

        div:first-child {
          font-size: 30px;
          font-weight: 700;
          animation: shake 5s infinite;

          @keyframes shake {

            0%,
            95% {
              transform: translate(0, 0)rotate(0deg);
            }

            100% {
              transform: translate(-8px, 0)rotate(-5deg);
            }

            95.5% {
              transform: translate(8px, 0)rotate(5deg);
            }
          }
        }

        div:last-child {
          font-size: 12px;
        }
      }

    }

    .setting-body-util {
      width: 98%;
      height: 20%;
      // padding-right: 20px;
      display: flex;
      flex-direction: row;
      justify-content: flex-end;
      align-items: center;
    }
  }

  .setting-body-userList {
    width: 80%;
    height: 400px;
    display: flex;
    justify-content: center;
    margin-top: 20px;
    border-radius: 12px 12px 0 0;
    // align-items: center;

    .el-table {
      // width: 100%;
      height: 100%;
      border-radius: 12px 12px 0 0;
    }
  }
}
</style>
