<template>
    <div class="nav-box">
        <div class="nav-head">
            <div class="head-title">
                <svg t="1773174021617" class="icon head-title-svg" viewBox="0 0 1024 1024" version="1.1"
                    xmlns="http://www.w3.org/2000/svg" p-id="5752" width="200" height="200">
                    <!-- 渐变定义 -->
                    <defs>
                        <linearGradient id="purplePink" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stop-color="#a855f7" />
                            <stop offset="100%" stop-color="#ec4899" />
                        </linearGradient>
                    </defs>

                    <path
                        d="M512 966.206061c-61.155556 0-120.50101-12.024242-176.355556-35.684849-53.915152-22.884848-102.4-55.466667-144.032323-97.09899S117.268687 743.434343 94.513131 689.519192c-23.660606-55.854545-35.684848-115.2-35.684848-176.355556s12.024242-120.50101 35.684848-176.355555C117.268687 282.763636 149.979798 234.278788 191.612121 192.646465c41.632323-41.632323 90.117172-74.343434 144.032323-97.09899 55.854545-23.660606 115.2-35.684848 176.355556-35.684849 61.155556 0 120.50101 12.024242 176.355556 35.684849 53.915152 22.884848 102.4 55.466667 144.032323 97.09899 41.632323 41.632323 74.343434 90.117172 97.09899 144.032323 23.660606 55.854545 35.684848 115.2 35.684848 176.355555s-12.024242 120.50101-35.684848 176.355556c-22.884848 53.915152-55.466667 102.4-97.09899 144.032323s-90.117172 74.343434-144.032323 97.09899c-55.854545 23.789899-115.2 35.684848-176.355556 35.684849z m0-859.79798C287.806061 106.408081 105.373737 288.840404 105.373737 513.034343S287.806061 919.660606 512 919.660606s406.626263-182.432323 406.626263-406.626263S736.193939 106.408081 512 106.408081z"
                        fill="url(#purplePink)" p-id="5753"></path>
                    <path
                        d="M512 813.252525c-78.092929 0-151.40202-30.383838-206.610101-85.591919C250.181818 672.581818 219.79798 599.143434 219.79798 521.050505c0-77.963636 30.383838-151.272727 85.462626-206.480808 55.078788-55.208081 128.258586-85.591919 206.222222-85.721212 12.8 0 23.272727 10.343434 23.272728 23.272727 0 12.8-10.343434 23.272727-23.272728 23.272727-135.111111 0.258586-245.139394 110.545455-245.139394 245.656566 0 135.49899 110.157576 245.656566 245.656566 245.656566s245.656566-110.157576 245.656566-245.656566v-0.517172c0-12.8 10.472727-23.272727 23.272727-23.272727s23.272727 10.472727 23.272727 23.272727v0.517172c0 78.092929-30.383838 151.40202-85.591919 206.610101C663.40202 782.868687 590.092929 813.252525 512 813.252525z"
                        fill="url(#purplePink)" p-id="5754"></path>
                    <path
                        d="M512 640.129293h-0.387879c-12.8-0.129293-23.143434-10.472727-23.143434-23.272727s10.472727-23.272727 23.272727-23.272728h0.258586c43.70101 0 79.256566-35.684848 79.256566-79.385858 0-43.830303-35.555556-79.385859-79.385859-79.385859s-79.385859 35.555556-79.385859 79.385859c0 1.939394 0.129293 3.878788 0.258586 5.818182 0.905051 12.8-8.662626 23.919192-21.591919 24.953535-12.8 0.905051-23.919192-8.662626-24.953535-21.591919-0.258586-3.10303-0.387879-6.206061-0.387879-9.179798 0-69.430303 56.50101-125.931313 125.931313-125.931313s125.931313 56.50101 125.931313 125.931313-56.242424 125.931313-125.672727 125.931313z m-0.129293 0z"
                        fill="url(#purplePink)" p-id="5755"></path>
                </svg>
                <div class="text">宠享到家</div>
            </div>
        </div>
        <div class="nav-main">
            <MenuMain></MenuMain>
        </div>
        <div class="nav-foot">
            <div class="foot-box">
                <div class="foot-box-img">
                    <img :src="userStore.userInfo.head_img" alt="">
                </div>
                <div class="foot-box-text">
                    <div class="foot-box-username">
                        {{ userStore.userInfo.shop_name }}
                    </div>
                    <div class="foot-box-email">
                        {{ userStore.userInfo.email }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import MenuMain from './MenuMain.vue';
import { useUserStore } from '@/stores/user';
const userStore = useUserStore();
</script>
<style scoped lang="scss">
.nav-box {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    // 头
    .nav-head {
        width: 100%;
        height: 10%;
        display: flex;
        align-items: center;
        justify-content: center;

        // 头-标题
        .head-title {
            width: 80%;
            height: 50%;
            display: flex;

            // 头-标题-图标
            .head-title-svg {
                display: block;
                width: 20%;
                height: 100%;
            }

            .text {
                width: 80%;
                height: 100%;
                line-height: 37px;
                padding-left: 5px;
                font-size: 18px;
                background: linear-gradient(90deg, #a855f7, #ec4899);
                background-clip: text;
                -webkit-background-clip: text;
                color: transparent;
            }
        }
    }

    // 菜单主体
    .nav-main {
        width: 80%;
        height: 70%;
        border-radius: 12px;
        background-color: #fff;
    }

    // 脚部用户
    .nav-foot {
        width: 100%;
        height: 20%;
        display: flex;
        justify-content: center;
        align-items: flex-end;

        .foot-box {
            width: 80%;
            height: 50%;
            display: flex;

            .foot-box-img {
                width: 30%;
                height: 100%;
                display: flex;
                align-items: center;

                img {
                    width: 70%;
                    height: 50%;
                    border-radius: 100%;
                    border: 1px solid black;
                }
            }

            .foot-box-text {
                width: 70%;
                height: 100%;
                display: flex;
                flex-direction: column;

                .foot-box-username {
                    width: 100%;
                    height: 50%;
                    // background-color: #a855f7;
                    font-size: 10px;
                    line-height: 53px;
                }

                .foot-box-email {
                    width: 100%;
                    height: 50%;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    // background-color: #ec4899;
                    font-size: 10px;
                    color: #787878;
                }
            }
        }
    }
}
</style>