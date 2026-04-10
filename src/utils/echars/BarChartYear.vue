<template>
    <div ref="chartRef" style="width: 80%; height: 80%"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)
let myChart = null

function initChart() {
    myChart = echarts.init(chartRef.value)

    const option = {
        tooltip: {
            trigger: 'axis',
            formatter: '{b}<br/>{a}：{c}k'
        },
        grid: {
            left: '10%',
            right: '5%',
            top: '5%',
            bottom: '5%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['一月', '二月', '三月', '四月', '五月', '六月',
                '七月', '八月', '九月', '十月', '十一月', '十二月'],
            axisLabel: {
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            min: 0,
            max: 60,
            interval: 10,
            axisLabel: {
                formatter: '{value}k'
            }
        },
        series: [
            {
                name: '数据量',
                type: 'bar',
                data: [12, 18, 25, 32, 20, 15, 22, 35, 42, 38, 29, 16],
                itemStyle: {
                    borderRadius: 4,
                    color: '#409EFF'
                },
                barWidth: '45%'
            }
        ]
    }

    myChart.setOption(option)
}

onMounted(() => {
    initChart()
    window.addEventListener('resize', () => myChart?.resize())
})

onUnmounted(() => {
    myChart?.dispose()
})
</script>