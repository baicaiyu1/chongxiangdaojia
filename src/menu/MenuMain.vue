<template>
    <div style="width: 100%;border-radius: 12px 12px 0 0;">
        <el-menu style="border-radius: 12px 12px 0 0;" class="el-menu-vertical-demo" @open="handleOpen"
            @close="handleClose" router :default-active="$route.fullPath || '/'">
            <el-sub-menu>
                <template #title>
                    <el-icon class="size">
                        <location />
                    </el-icon>
                    <span class="size">首页</span>
                </template>
                <el-menu-item-group>
                    <el-menu-item class="size" index="/index">仪表盘</el-menu-item>
                    <el-menu-item class="size" index="/home">子菜单</el-menu-item>
                </el-menu-item-group>
            </el-sub-menu>
            <el-menu-item index="/order">
                <el-icon class="size"><icon-menu /></el-icon>
                <template #title><span class="size">订单</span></template>
            </el-menu-item>
            <el-menu-item index="/setting">
                <el-icon class="size">
                    <setting />
                </el-icon>
                <template #title><span class="size">设置</span> </template>
            </el-menu-item>
        </el-menu>
    </div>

</template>
<script setup lang="ts">
import {
    Menu as IconMenu,
    Location,
    Setting,
} from '@element-plus/icons-vue'

const handleOpen = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
</script>
<style scoped lang="scss">
.size {
    font-size: 11px;
}

el-menu-vertical-demo {
    border-radius: 12px 12px 0 0;


}

:deep(.el-sub-menu__title) {
    border-radius: 12px 12px 0 0;
}

:deep(.el-sub-menu__title:hover) {
    border-radius: 12px 12px 0 0;
    background-color: #6a1b5d;
    color: aliceblue;
}

:deep(.el-sub-menu__title.is-active) {
    color: #6a1b5d;
}

:deep(.el-menu-item:hover) {
    background-color: #6a1b5d;
    color: aliceblue;
}

:deep(.el-menu-item.is-active) {
    color: #6a1b5d;
}



:deep(.active-text-color) {
    color: #6a1b5d;
}
</style>