<template>
  <div class="order-box">
    <div class="oredr-util-box"></div>
    <div class="order-body-box">
      <div class="order-body-table">
        <el-table :data="orderList" class="order-table" style="width: 100%">
          <el-table-column prop="id" label="订单ID" width="80" align="center" />
          <el-table-column prop="date" label="订单创建日期" />
          <el-table-column label="是否过期" align="center">
            <template #default="scope">
              {{ isExpired(scope.row.end_date) ? '已过期' : '未过期' }}
            </template>
          </el-table-column>
          <el-table-column prop="username" label="用户名" align="center" />
          <el-table-column prop="pet_type" label="宠物类别" width="80" align="center" />
          <el-table-column label="宠物数量" width="80" align="center">
            <template #default="scope">
              {{ scope.row.pet_name.split(',').length }}
            </template>
          </el-table-column>
          <el-table-column prop="package_field" label="套餐内容" align="center" />
          <el-table-column label="订单状态" align="center">
            <template #default="scope">
              {{ scope.row.progress_field === 1 ? '待接单' : scope.row.progress_field === 2 ? '进行中' :
                scope.row.progress_field === 3 ? '已完成' : scope.row.progress_field === 0 ? '已取消' :
                  '未知'
              }}
            </template>
          </el-table-column>
          <el-table-column prop="price" label="订单金额" align="center" />
          <el-table-column label="操作">
            <template #default="scope">
              <div style="display: flex;">
                <el-button @click="acceptOrderClick(scope.row.id)" v-if="scope.row.progress_field === 1" type="primary"
                  size="small">接单</el-button>
                <el-button @click="cancelOrderClick(scope.row.id)" v-if="scope.row.progress_field === 1" type="danger"
                  size="small">拒绝</el-button>
                <el-button @click="completeOrderClick(scope.row.id)" v-if="scope.row.progress_field === 2"
                  type="primary" size="small">提交完成</el-button>
                <el-button v-if="scope.row.progress_field === 3" type="success" size="small">已完成</el-button>
                <el-button v-if="scope.row.progress_field === 0" type="danger" size="small">已取消</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="order-body-pagination">
        <el-pagination @prev-click="prevOrderClick" @next-click="nextOrderClick"
          @update:current-page="handleCurrentPageChange" v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize" layout="prev, pager, next,total" background :total="pagination.total"
          :small="true" />
      </div>
    </div>
  </div>

  <el-dialog v-model="isShowAddOrderImgDialog" title="上传完单图片" width="500" align-center>
    <div style="width: 100%;">
      <el-upload v-model:file-list="fileList" :action="uploadUrl" list-type="picture-card" :headers="uploadHeaders"
        :on-preview="handlePictureCardPreview" :on-remove="handleRemove" name="order_img">
        <el-icon>
          <Plus />
        </el-icon>
      </el-upload>

    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="isShowAddOrderImgDialog = false">取消</el-button>
        <el-button type="primary" @click="handleUploadOrderImgClick">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogVisible">
    <img style="width: 100%; height: 100%;" fit="contain" :src="dialogImageUrl" alt="Preview Image" />
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

import type { UploadProps } from 'element-plus'
import { getOrderListApi, acceptOrderApi, cancelOrderApi, completeOrderApi } from '@/api/order'
import { useUserStore } from '@/stores/user';

const userStore = useUserStore()

// 分页参数
const pagination = ref({
  total: 1, // 总条数
  currentPage: 1, // 当前页码
  pageSize: 10, // 每页条数
  // 页码
  pages: 0,
  isMore: true, // 是否还有更多数居
})
// 订单列表
const orderList = ref([
])

// 获取订单列表
const getOrderList = async () => {
  const id = userStore.userInfo.id
  const currentPage = pagination.value.currentPage
  const pageSize = pagination.value.pageSize
  console.log("当前页码", currentPage, "每页条数", pageSize);
  if (orderList.value.length >= pagination.value.total) {
    ElMessage({
      message: '没有更多订单了',
      type: 'warning',
    })
    pagination.value.isMore = false
    return
  }
  const res = await getOrderListApi(
    id,
    currentPage,
    pageSize,
  )
  if (res.code === 200) {
    orderList.value = res.list
    pagination.value.total = res.total
    pagination.value.pages = res.pages
  }
}
// 判断是否过期
const isExpired = (item) => {
  const now = new Date()
  const orderDate = new Date(item)
  return now > orderDate
}

// 上一页
const prevOrderClick = () => {
  getOrderList()
}
// 下一页
const nextOrderClick = () => {
  getOrderList()
}
// 分页改变
const handleCurrentPageChange = (val) => {
  pagination.value.currentPage = val
  getOrderList()
}

// 接取订单
const acceptOrderClick = async (id: number) => {
  const res = await acceptOrderApi(id)
  if (res.affectedRows === 1) {
    ElMessage({
      message: '接单成功',
      type: 'success',
    })
    getOrderList()
  }
}

// 拒绝订单
const cancelOrderClick = async (id: number) => {
  const res = await cancelOrderApi(id)
  if (res.affectedRows === 1) {
    ElMessage({
      message: '取消成功',
      type: 'success',
    })
    getOrderList()
  }
}
// 上传图片提交完成订单控制按钮
const isShowAddOrderImgDialog = ref(false)
// 上传文件列表
const fileList = ref<UploadUserFile[]>([

])
// 订单id
let orderId = 0
// 上传图片地址
const uploadUrl = ref('http://localhost:3000/order/uploadOrderImg')
const uploadHeaders = computed(() => {
  const token = localStorage.getItem('token')
  return {
    Authorization: `Bearer ${token}` // 格式必须和后端一致
  }
})
// 上传图片预览地址
const dialogImageUrl = ref('')
// 上传图片预览弹窗
const dialogVisible = ref(false)
// 上传图片删除
const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  console.log(uploadFile, uploadFiles)
}
// 上传图片预览
const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

// 上传图片提交完成订单
const handleUploadOrderImgClick = async () => {
  const imgData = [fileList.value.map((item) => item.response.data)]
  console.log(imgData)
  const id = orderId
  const order_id = orderId
  console.log(order_id)
  const res = await completeOrderApi(order_id, id, imgData)
  console.log(res)
  ElMessage({
    message: '提交成功',
    type: 'success',
  })
  fileList.value = []
  isShowAddOrderImgDialog.value = false
  getOrderList()
}
const completeOrderClick = async (id: number) => {
  orderId = id
  console.log(orderId)
  isShowAddOrderImgDialog.value = true
}
// 初始化获取订单列表
onMounted(() => {
  getOrderList()
})
</script>

<style scoped lang="scss">
// 订单盒子
.order-box {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  // 工具栏
  .oredr-util-box {
    margin-top: 20px;
    width: 100%;
    height: 33%;
    background-color: #fff;
    border-radius: 10px;
  }

  // 主体
  .order-body-box {
    width: 100%;
    height: 60%;
    background-color: #fff;

    .order-body-table {
      width: 95%;
      height: 380px;
      margin: 0 auto;


      .order-table {
        height: 98%;
      }
    }

    .order-body-pagination {
      width: 95%;
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }
  }
}

.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
