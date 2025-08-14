<template>
    <div class="home">
        <div class="home-banner">
            <img src="@images/close-scroll.png" alt="">
        </div>
        <div class="home-container">
            <BaseLoading v-if="state.loading"></BaseLoading>
            <div class="home-container-head">
                <img :src="resultImg" alt="" v-if="resultImg">

            </div>
            <div class="home-container-canvas">
                <BaseCanvas ref="baseCanvasRef" class="home-container-canvas__canvas"></BaseCanvas>
                <div class="canvas-action">
                    <a class="canvas-action-clear" href="javascript:;" @click="handleCanvasClear">清空</a>
                    <div class="canvas-labels">
                        <span class="canvas-labels-label" v-for="label in state.labels" :key="label">{{ label }}</span>
                    </div>
                    <img class="canvas-action-refresh" src="@images/refresh.png" alt="" @click="handleLabelRefresh">
                    <a class="canvas-action-undo" href="javascript:;" @click="handleCanvasUndo">撤销</a>
                </div>
            </div>
            <div class="home-container-action">
                <a href="javascript:;" @click="handleGenerate">生成</a>
                <a href="javascript:;" @click="handleMount">装裱</a>
            </div>
            
        </div>
        <div class="home-copyright">
            <div class="home-copyright-logo">
                <img :src="configs?.left_logo" alt="">
                <img :src="configs?.right_logo" alt="">
            </div>
            <div class="home-copyright-name">
                <p>{{ configs?.foot1 }}</p>
                <p>{{ configs?.foot2 }}</p>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import useCommonStore from '@/store/modules/common'
import useMainStore from '@/store/modules/main'
import BaseCanvas from '@/components/BaseCanvas.vue'
import BaseLoading from '@/components/BaseLoading.vue'

const router = useRouter()
const commonStore = useCommonStore()
const mainStore = useMainStore()
const { configs } = storeToRefs(commonStore)
const { resultImg, qrcodeImg, shouldClearCanvas } = storeToRefs(mainStore)

const baseCanvasRef = ref<InstanceType<typeof BaseCanvas>>()

// 中英文提示词对照表
const labelMap: Record<string, string> = {
    '山峦': 'mountains',
    '花鸟': 'flowers and birds',
    '河流': 'river',
    '月亮': 'moon',
    '树枝': 'tree branches',
    '荷花': 'lotus',
    '老虎': 'tiger',
    '老鹰': 'eagle'
}

const generatorLabels = () => {
    const randomLabels = ['山峦', '花鸟', '河流', '月亮', '树枝', '荷花', '老虎', '老鹰'];

    const randomSelection = [...randomLabels]
        .sort(() => 0.5 - Math.random())
        .slice(0, 2);
    return randomSelection
}

const state = reactive({
    loading: false,
    labels: generatorLabels(),
})

// 监听清空预览效果状态
watch(shouldClearCanvas, (newVal) => {
    if (newVal) {
        // 清空预览效果和二维码
        resultImg.value = ''
        qrcodeImg.value = ''
        mainStore.resetClearCanvas()
    }
})

/**
 * 清空
 */
const handleCanvasClear = () => {
    // ctx?.clearRect(0, 0, canvas.value?.width, canvas.value?.height)
    baseCanvasRef.value?.clear()

}

/**
 * 撤销
 */
const handleCanvasUndo = () => {
    // ctx?.restore()
    baseCanvasRef.value?.undo()

}


/**
 * 刷新标签
 */
const handleLabelRefresh = () => {
    state.labels = generatorLabels()

}


/**
 * 生成
 */
const handleGenerate = async () => {
    state.loading = true
    try {
        // 将当前显示的中文提示词转换为英文
        const englishPrompts = state.labels.map(label => labelMap[label] || label).filter(Boolean)
        
        const { data } = await axios.post('/generate', {
            prompt: englishPrompts,
            image: baseCanvasRef.value?.exportBase64()
        })
        resultImg.value = data?.image
    } catch (error) {
        console.error(error)
    } finally {
        state.loading = false
    }
}

/**
 * 装裱
 */
const handleMount = async () => {
    if (!resultImg.value) {
        return
    }

    state.loading = true
    try {
        const { data } = await axios.post('/save', {
            last_image: resultImg.value
        })
        qrcodeImg.value = data?.qrcode
    } catch (error) {
        console.error(error)
    } finally {
        state.loading = false
        router.push({
            name: 'result'
        })
        // qrcodeImg.value = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAIAAABL1vtsAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAEXRFWHRTb2Z0d2FyZQBTbmlwYXN0ZV0Xzt0AAAAXdEVYdFVzZXIgQ29tbWVudABTY3JlZW5zaG9093UNRwAAArRJREFUOI3NVEtLlVEUXfuc7/O72gtJrMRCUorCW0ENlIwig5RbgyBqFAlqgzDTzEH0C5LoWg16EXlH4cgeVA4SQokiqXxRpIVKimRXNOw+vsc5u4l6064NqkFrdNjstc7aZ7EPMTP+DuIv+QCMudPIJNc2qxef2HY1a5W0m4S0TFGYS8GjMjudZopzgxy+7j1774J5R44o8cvtOSIvU2QsJUEIf+eP4/x6SD3pUZ1DGkS7NpotJ2ev51msronsbYi9GlT8W3QOqj0XYpmnI3OVhIuM6uhYMM2UiNh41Os97lbdn/XYFEuJnJVi0xraly8DfrnMRzEHa89Gw1fSFr4FgJjDZirdeOZebHUdDRIGCdKM/q/6wxf1uEeN7jfrSsyYOy/EeYkMTTCAsiLj+fnUgF+y8rT2tPZYqYBfPj+fWlZkABieWFzi7bAGUNfsCEKowrpXbfmzyJ9F96qtUIXlKa696wB4M6yTS5AQD7sUgLxMURqM943qojzZVu9rq/cV5cnXwzrQaG9YLQC09ioSIqmE7BhQ4Wk+vtOYivLBy3bHgBIEQXj6Th26Go84XLnbGPvG7f2KhEw+iNK42e5lp1NVsTkd56PX7PtdqrnTO3bLjjo4VWyuWk632z01fyUSoWaeccGcIryOc6nZ6XTkmt3RrwSBAWYU5IqWKt9QWO9piLvaANH4JTOJCxDFPVTcsT2FUHnKtnVCM5ixOUuEyi1P4UTIsT0C0aKJABDS7P6sK5vsNIseVPsCW+SBrfJRjbUijSqb7N4RLaSxgJIYJLvedWaXS3tuSb68VWb5TBAh5qCyyW7tU8KYMS8Fxi7+MkhBbsKeMMzWPlUSjA+GeTDMpcH4z3wABesTzQkXI5Nc06xefuKEF+UuSQGAiAMhZ/imRGEuNSZd9j/GP/i1/g+JH4FndzKyqy1hAAAAAElFTkSuQmCC'
    }
}

</script>

<style scoped lang="scss">
.home {
    background: url('@images/home-bg.png') no-repeat center / 100% 100%;
    height: 100vh;
    overflow: hidden auto;
    .home-banner {
        height: px2vw(201);
        img {
            width: 100%;
            height: 100%;
        }
    }

    .home-container {
        margin: px2vw(60) auto;
        width: px2vw(696);
        height: px2vw(1374);
        background: url('@images/knot-bg.png') no-repeat center / contain;
        overflow: hidden;
        padding: px2vw(70) px2vw(60) 0;
        position: relative;
        .home-container-head {
            margin: 0 auto;
            background: #FDF9E8;
            display: flex;
            align-items: center;
            justify-content: center;
            width: px2vw(539);
            height: px2vw(539);
            img {
                width: px2vw(506);
                height: px2vw(506);
            }
        }
        .home-container-canvas {
            width: px2vw(539);
            margin: px2vw(22) auto 0;
            .home-container-canvas__canvas {
                width: 100%;
                height: px2vw(539);
            }
            .canvas-action {
                margin-top: px2vw(20);
                display: flex;
                align-items: center;
                gap: px2vw(20);
                .canvas-action-clear {
                    width: px2vw(100);
                    height: px2vw(40);
                    background: url('@images/common-btn.png') no-repeat center / 100% 100%;
                    text-align: center;
                    line-height: px2vw(40);
                    color: #A77555;
                    -webkit-text-stroke-width: 0.8px;
                    -webkit-text-stroke-color: #FACC15;
                    font-family: "HelloFont WenYiHei";
                    font-size: px2vw(24);
                    font-style: normal;
                    font-weight: 400;
                }
                .canvas-labels {
                    margin-left: auto;
                    display: flex;
                    align-items: center;
                    gap: px2vw(42);

                    .canvas-labels-label {
                        border-radius: px2vw(15.5);
                        border: px2vw(2) solid #C9956A;
                        background: #FDDF66;
                        min-width: px2vw(76);
                        height: px2vw(31);
                        flex-shrink: 0;
                        color: #A77555;
                        font-family: "HelloFont WenYiHei";
                        font-size: px2vw(20);
                        font-style: normal;
                        font-weight: 400;
                        line-height: px2vw(31);
                        text-align: center;
                    }
                }
                .canvas-action-refresh {
                    width: px2vw(39);
                    height: px2vw(39);
                    flex-shrink: 0;
                }
                .canvas-action-undo {
                    width: px2vw(100);
                    height: px2vw(40);
                    background: url('@images/common-btn.png') no-repeat center / 100% 100%;
                    text-align: center;
                    line-height: px2vw(40);
                    color: #A77555;
                -webkit-text-stroke-width: px2vw(0.8);
                    -webkit-text-stroke-color: #FACC15;
                    font-family: "HelloFont WenYiHei";
                    font-size: px2vw(24);
                    font-style: normal;
                    font-weight: 400;
                }

            }
        }
        .home-container-action {
            margin-top: px2vw(50);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: px2vw(42);
            >a {
                width: px2vw(150);
                height: px2vw(35);
                background: url('@images/common-btn.png') no-repeat center / 100% 100%;
                text-align: center;
                line-height: px2vw(35);
                color: #A77555;
                -webkit-text-stroke-width: px2vw(0.8);
                -webkit-text-stroke-color: #FACC15;
                font-family: "HelloFont WenYiHei";
                font-size: px2vw(24);
                font-style: normal;
                font-weight: 400;
                text-align: center;
            }
        }
    }

    .home-copyright {
        position: fixed;
        bottom: px2vw(20);
        left: px2vw(30);
        right: px2vw(30);
        background: url('@images/juanzhou.png') no-repeat center / 100% 100%;
        height: px2vw(277);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        .home-copyright-logo {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: px2vw(94);
            margin-bottom: px2vw(7);

            img {
                max-width: px2vw(90);
                max-height: px2vw(90);
                width: auto;
                height: auto;
            }
        }
        .home-copyright-name {
            p {
                text-align: center;
                color: #A77555;
                text-align: center;
                font-family: "Source Han Sans SC";
                font-size: px2vw(20);
                font-style: normal;
                font-weight: 500;
                line-height: px2vw(25);
            }
        }
    }
}
</style>