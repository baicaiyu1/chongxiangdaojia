<template>
    <el-table :data="tableData" style=" width: 100%;height: 85%;">
        <el-table-column prop="username" label="产品名称" width="180" />
        <el-table-column prop="productData" label="销售额" width="140" />
        <el-table-column prop="num" label="库存" width="140" />
        <el-table-column prop="price" label="金额" width="140" />
        <el-table-column label="库存状态">
            <template #default="{ row }">
                <el-button type="danger" size="small" v-if="row.num < 1">不足</el-button>
                <el-button type="primary" size="small" v-else>富余</el-button>
            </template>
        </el-table-column>
    </el-table>
</template>

<script setup lang="ts">
const tableData = [
    {
        username: '狗粮',
        productData: 68,
        num: 54,
        price: 199,
        isStorageNull: true
    },
    {
        username: '无盐金枪鱼罐头',
        productData: 198,
        num: 57,
        price: 28,
        isStorageNull: false
    },
    {
        username: '伊丽莎白圈',
        productData: 30,
        num: 56,
        price: 40,
        isStorageNull: false
    },
    {
        username: '鸡肉冻干',
        productData: 897,
        num: 76,
        price: 35,
        isStorageNull: false
    },
    {
        username: '羊奶布丁',
        productData: 478,
        num: 86,
        price: 89,
        isStorageNull: false
    },
    {
        username: '磨牙棒',
        productData: 1897,
        num: 0,
        price: 20,
        isStorageNull: false
    },
    {
        username: '牵引绳',
        productData: 99,
        num: 32,
        price: 45,
        isStorageNull: false
    },
]
</script>

<style></style>