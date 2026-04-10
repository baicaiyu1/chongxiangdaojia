<template>
    <div class="common-layout">
        <el-container>
            <el-aside class="nav">
                <MenuIndex></MenuIndex>
            </el-aside>
            <el-main>
                <router-view></router-view>
            </el-main>
        </el-container>
    </div>
</template>
<script setup lang="ts">
import MenuIndex from '@/menu/MenuIndex.vue';
</script>
<style scoped>
.nav {
    width: 16vw;
    height: 100vh;
}
</style>