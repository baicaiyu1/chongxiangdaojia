<template>
    <div class="body">
        <div class="util">
            <div class="say-hai">
                <span style="font: 10px;">Hi {{ userStore.userInfo.shop_name }}</span><br><span
                    style="font-size: 35px;">欢迎回来</span>
            </div>
            <div class="util-right">
                <div class="search">
                    <el-input v-model="input2" class="responsive-input" placeholder="搜索" :prefix-icon="Search" />
                </div>
                <div class="ding">
                    <div class="ding-icon"><el-icon class="icon">
                            <Bell />
                        </el-icon></div>
                    <div class="ding-num">
                        <div>3</div>
                    </div>
                </div>
            </div>

        </div>
        <div class="body-box">
            <div class="head">
                <div class="left">
                    <div class="item">
                        <div class="top">
                            <div class="img-box">
                                <div class="box one">
                                    <el-icon class="icon">
                                        <UserFilled />
                                    </el-icon>
                                </div>
                            </div>
                            <div class="order-by-box">
                                <div class="box">
                                    <div class="top" v-if="isAsc.one">
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#3eb2f9 ;">
                                                <Top />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #3eb2f9;">
                                            {{ Profit.one }}%</div>
                                    </div>
                                    <div class="top" v-else>
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#f9443e ;">
                                                <Bottom />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #f9443e;">
                                            {{ Profit.one }}%</div>
                                    </div>
                                    <div class="bottom">本周</div>
                                </div>
                            </div>
                        </div>
                        <div class="bottom">
                            <span style="font-size: 8px;color: #7e7e7e;">今天的访客</span><br />
                            <span>{{ ProfitData.one }}</span>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="img-box">
                                <div class="box two">
                                    <el-icon class="icon">
                                        <GoodsFilled />
                                    </el-icon>
                                </div>
                            </div>
                            <div class="order-by-box">
                                <div class="box">
                                    <div class="top" v-if="isAsc.two">
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#3eb2f9 ;">
                                                <Top />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #3eb2f9;">
                                            {{ Profit.two }}%</div>
                                    </div>
                                    <div class="top" v-else>
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#f9443e ;">
                                                <Bottom />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #f9443e;">
                                            {{ Profit.two }}%</div>
                                    </div>
                                    <div class="bottom">本周</div>
                                </div>
                            </div>
                        </div>
                        <div class="bottom">
                            <span style="font-size: 8px;color: #7e7e7e;">今天销售的产品</span><br />
                            <span>{{ ProfitData.two }}</span>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="img-box">
                                <div class="box three">
                                    <el-icon class="icon">
                                        <DataLine />
                                    </el-icon>
                                </div>
                            </div>
                            <div class="order-by-box">
                                <div class="box">
                                    <div class="top" v-if="isAsc.three">
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#3eb2f9 ;">
                                                <Top />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #3eb2f9;">
                                            {{ Profit.three }}%</div>
                                    </div>
                                    <div class="top" v-else>
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#f9443e ;">
                                                <Bottom />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #f9443e;">
                                            {{ Profit.three }}%</div>
                                    </div>
                                    <div class="bottom">本周</div>
                                </div>
                            </div>
                        </div>
                        <div class="bottom">
                            <span style="font-size: 8px;color: #7e7e7e;">今天收入</span><br />
                            <span>{{ ProfitData.three }}</span>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="img-box">
                                <div class="box four">
                                    <el-icon class="icon">
                                        <PieChart />
                                    </el-icon>
                                </div>
                            </div>
                            <div class="order-by-box">
                                <div class="box">
                                    <div class="top" v-if="isAsc.four">
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#3eb2f9 ;">
                                                <Top />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #3eb2f9;">
                                            {{ Profit.four }}%</div>
                                    </div>
                                    <div class="top" v-else>
                                        <div><el-icon style="width: 100%;height: 100%;font-weight: 800;color:#f9443e ;">
                                                <Bottom />
                                            </el-icon></div>
                                        <div style="font-size: 10px;line-height: 20px;text-align: left;color: #f9443e;">
                                            {{ Profit.four }}%</div>
                                    </div>
                                    <div class="bottom">本周</div>
                                </div>
                            </div>
                        </div>
                        <div class="bottom">
                            <span style="font-size: 8px;color: #7e7e7e;">全部销售额</span><br />
                            <span>{{ ProfitData.four }}</span>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="img-box">
                                <div class="box two">
                                    <el-icon class="icon">
                                        <Service />
                                    </el-icon>
                                </div>
                            </div>
                            <div class="order-by-box">

                            </div>
                        </div>
                        <div class="bottom">
                            <span style="font-size: 8px;color: #7e7e7e;">在线会员</span><br />
                            <span>{{ ProfitData.five }}</span>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="img-box">
                                <div class="box one">
                                    <el-icon class="icon">
                                        <ShoppingCartFull />
                                    </el-icon>
                                </div>
                            </div>
                            <div class="order-by-box">

                            </div>
                        </div>
                        <div class="bottom">
                            <span style="font-size: 8px;color: #7e7e7e;">订单总数</span><br />
                            <span>{{ ProfitData.seven }}</span>
                        </div>
                    </div>
                </div>
                <div class="right">
                    <div class="item">
                        <div>销售额汇总</div>
                        <BarChartYear></BarChartYear>
                    </div>
                    <div class="item">
                        <div style="width: 50%;height: 50%;padding-left:20px ;">
                            <div class="month-icon">
                                <el-icon class="icon">
                                    <DataLine />
                                </el-icon>
                            </div>
                            <span style="font-size: 8px;color: #7e7e7e;">总收入</span><br />
                            <span>{{ monthPrice }}</span><span style="font-size: 8px;">本月</span>
                        </div>

                    </div>
                </div>
            </div>
            <div class="foot">
                <div class="item">
                    <div class="customer-list">
                        <div style="width: 100%;height: 20%;">客户列表</div>
                        <div class="customer-list-box" style="width: 100%;height: 80%;overflow-y: auto;">
                            <div style="width: 100%;height: 20%;margin-bottom: 5px;display: flex;"
                                v-for="item in customerList" :key="item.id">
                                <div class="customer-img-box"
                                    style="width: 15%;height: 100%;border-radius: 100%;border-radius:100%;display: flex;justify-content: center;align-items: center;">
                                    <img style="display: block;width: 100%;height: 100%;border-radius: 100%;"
                                        :src="item.src" alt="">
                                </div>
                                <div style="font-size: 12px;padding-left:5px ;line-height: 26px;">{{ item.name.charAt(0)
                                    }}{{ item.name.length == 3 ? "**" : item.name.length == 4 ? "***" : "*" }}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="item" @click="click">
                    <div style="width: 90%;height: 90%;">
                        <div style="text-align: center;">产品销售额</div>
                        <ProductSalesTable></ProductSalesTable>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import BarChartYear from '@/utils/echars/BarChartYear.vue'
import ProductSalesTable from './ProductSalesTable.vue'
import {
    Bell,
    UserFilled,
    Top,
    Bottom,
    GoodsFilled,
    DataLine,
    PieChart,
    Service,
    ShoppingCartFull
} from '@element-plus/icons-vue'
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'
// import { getUserInfo } from '@/api/user'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()

onMounted(async () => {
    // const res = await getUserInfo(1)
    // userStore.setUserInfo(res);
    // console.log(userStore.userInfo);
})
const click = () => {
    console.log(userStore.userInfo);
}
// 本月收入
const monthPrice = ref(9892)

// 盈亏
const isAsc = ref({
    one: true,
    two: false,
    three: true,
    four: true,
})

// 盈亏概率
const Profit = ref({
    one: 23,
    two: 10,
    three: 28,
    four: 14,
})
// 盈亏数据
const ProfitData = ref({
    one: 4556,
    two: 3476,
    three: 13890,
    four: 35,
    five: 89,
    seven: 2679
})

// 客户列表
const customerList = ref([
    {
        id: 1,
        src: "../../../public/customerList/1.png",
        name: "张凤霞"
    },
    {
        id: 2,
        src: "../../../public/customerList/2.png",
        name: "赵德柱"
    },
    {
        id: 3,
        src: "../../../public/customerList/3.png",
        name: "诸葛孔明"
    },
    {
        id: 4,
        src: "../../../public/customerList/4.png",
        name: "白起"
    },
    {
        id: 5,
        src: "../../../public/customerList/5.png",
        name: "张无忌"
    },
    {
        id: 6,
        src: "../../../public/customerList/6.png",
        name: "孙悟空"
    },
    {
        id: 7,
        src: "../../../public/customerList/7.png",
        name: "王莽"
    },
]);
const input2 = ref('')
</script>


<style scoped lang="scss">
.body {
    width: 100%;
    height: 100%;
    // color: #7e7e7e;

    .util {
        width: 100%;
        height: 15%;
        display: flex;

        .say-hai {
            left: 0;
            width: 15%;
            height: 100%;
            line-height: 1.2;

            span:nth-child(1) {
                font-size: 13px;
            }

            span:nth-child(2) {
                font-size: 60px;
            }
        }

        .util-right {
            width: 85%;
            height: 100%;
            display: flex;
            justify-content: flex-end;

            .search {
                width: 20%;
                height: 100%;
                padding: 10px 50px 0 50px;
                // background-color: antiquewhite;


            }

            .ding {
                width: 10%;
                height: 100%;
                display: flex;

                .ding-icon {
                    width: 50%;
                    height: 50%;
                    display: flex;
                    // align-items: center;
                    justify-content: flex-end;

                    .icon {
                        padding: 13px 0 0 0;
                        font-size: 18px;
                    }

                }

                .ding-num {
                    width: 50%;
                    height: 50%;
                    padding: 5px 0 0 0;

                    div {
                        border-radius: 100%;
                        width: 15px;
                        height: 15px;
                        text-align: center;
                        align-items: 15px;
                        font-size: 10px;
                        background-color: orange;
                        color: #fff;
                    }
                }
            }
        }


    }

    .body-box {
        width: 100%;
        height: 85%;

        .head {
            width: 100%;
            height: 70%;
            display: flex;

            .left {
                width: 40%;
                height: 100%;
                display: flex;
                flex-wrap: wrap;
                justify-content: flex-start;

                .item {
                    width: 40%;
                    height: 30%;
                    background-color: #fff;
                    border-radius: 12px;

                    .top {
                        width: 100%;
                        height: 60%;
                        display: flex;

                        .img-box {
                            width: 60%;
                            height: 100%;
                            padding: 20px 0 0 30px;

                            .box {
                                width: 48%;
                                height: 56%;
                                border-radius: 100%;
                                display: flex;
                                justify-content: center;
                                align-items: center;

                                .icon {
                                    font-size: 20px;
                                    border-radius: 100%;

                                }
                            }

                            .one {
                                background-color: rgba($color: #3eb2f9, $alpha: 0.4);

                                .icon {
                                    color: #3eb2f9;
                                }
                            }

                            .two {
                                background-color: rgba($color: #955dfd, $alpha: 0.4);

                                .icon {
                                    color: #955dfd;
                                }
                            }

                            .three {
                                background-color: rgba($color: #ffe95c, $alpha: 0.4);

                                .icon {
                                    color: #ffe95c;
                                }
                            }

                            .four {
                                background-color: rgba($color: #ff93be, $alpha: 0.4);

                                .icon {
                                    color: #ff93be;
                                }
                            }
                        }

                        .order-by-box {
                            width: 40%;
                            height: 100%;
                            display: flex;
                            align-items: center;

                            .box {
                                width: 100%;
                                height: 50%;
                                // background-color: #3eb2f9;

                                .top {
                                    width: 100%;
                                    height: 50%;
                                    display: flex;

                                    div {
                                        width: 50%;
                                        height: 100%;
                                    }
                                }

                                .bottom {
                                    font-size: 8px;
                                    color: #5f5f5f;
                                    width: 100%;
                                    height: 50%;
                                    padding-left: 10px;
                                }
                            }
                        }
                    }

                    .bottom {
                        width: 100%;
                        height: 40%;
                        padding-left: 30px;
                        line-height: 1.1;
                    }

                }

                .item:nth-child(even) {
                    margin-left: 30px;
                }

            }

            .right {
                width: 60%;
                height: 97%;
                display: flex;
                flex-direction: column;
                justify-content: space-between;

                .item {
                    border-radius: 12px;
                }

                .item:nth-child(1) {
                    width: 100%;
                    height: 75%;
                    background-color: #fff;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-around;
                    // padding-left: 30px;
                    align-items: center
                }

                .item:nth-child(2) {
                    width: 100%;
                    height: 20%;
                    background-color: #fff;
                    // padding-left: 15px;
                    padding-top: 2px;
                    line-height: 1.1;

                    .month-icon {
                        width: 30px;
                        height: 30px;
                        border-radius: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background-color: rgba(#ffe95c, 0.4);

                        .icon {
                            width: 50%;
                            height: 50%;
                            color: #ffe95c;
                        }


                    }
                }
            }
        }

        .foot {
            width: 100%;
            height: 30%;
            display: flex;
            justify-content: space-between;

            .item {
                border-radius: 12px;
            }

            .item:nth-child(1) {
                width: 20%;
                height: 100%;
                background-color: #fff;
                display: flex;
                justify-content: center;
                align-items: center;

                .customer-list {
                    width: 90%;
                    height: 90%;

                    .customer-list-box::-webkit-scrollbar {
                        display: none;

                        .customer-img-box {

                            .customer-img {
                                // display: block;
                                // width: 100%;
                                // height: 100%;
                            }
                        }


                    }
                }
            }

            .item:nth-child(2) {
                width: 75%;
                height: 100%;
                background-color: #fff;
                display: flex;
                justify-content: space-around;
                align-items: center;
                flex-direction: column;
            }
        }
    }
}

:deep(.el-input__inner) {
    font-size: 10px;
}

:deep(.el-input__wrapper) {
    border-radius: 12px;
    box-shadow: none !important;
    border: none !important;
}

:deep(.el-input__wrapper.is-focus) {
    box-shadow: none !important;
    border: none !important;
}
</style>