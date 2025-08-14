<template>
    <div class="result">
        <div class="result-back-btn" @click="handleBack">
            <span>←</span>
        </div>
        <div class="result-header">
            <img src="@images/云趣探印.png" alt="">
        </div>
        <p class="result-title">墨韵尚林<br>妙染雅赏</p>
        <p class="result-title2">乙巳年季夏云趣探于广州画祝</p>
        <div class="result-content">
            <img class="result-content-main" :src="resultImg" alt="">
            <img class="result-content-yz1" src="@images/数字乡村印章.png" alt="">
            <img class="result-content-yz2" src="@images/华南理工印章.png" alt="">
        </div>
        <div class="result-no">
            <span>收藏编号</span>
            <span>NO.1688</span>
        </div>
        <div class="result-qrcode">
            <img :src="qrcodeImg" alt="">
        </div>
        <div class="result-copyright">
            <p>华南理工大学</p>
            <p>数字乡村与文旅可持续发展重点实验室</p>
            <p>广州云趣探信息科技有限公司</p>
            <p>2025 © 版权所有</p>
        </div>

        <div class="result-footer">
            <div class="result-footer-3d">
                <img class="result-footer-3d__el" :src="item" alt="" v-for="(item, index) in configs?.images" :key="index">
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import useCommonStore from '@/store/modules/common'
import useMainStore from '@/store/modules/main'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

const router = useRouter()
const commonStore = useCommonStore()
const mainStore = useMainStore()
const { configs } = storeToRefs(commonStore)
const { resultImg, qrcodeImg } = storeToRefs(mainStore)

/**
 * 返回到主页面
 */
const handleBack = () => {
    // 触发清空画板
    mainStore.clearCanvas()
    router.push({ name: 'home' })
}

</script>

<style scoped lang="scss">
    .result {
        background: #255d82;
        height: 100vh;
        overflow: hidden auto;
        background: url('@images/result-bg.png') no-repeat center / 100% 100%;
        position: relative;
        
        .result-back-btn {
            position: absolute;
            top: px2vw(30);
            left: px2vw(30);
            width: px2vw(60);
            height: px2vw(60);
            background: rgba(255, 255, 255, 0.9);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10;
            
            &:hover {
                background: rgba(255, 255, 255, 1);
                transform: scale(1.1);
            }
            
            span {
                font-size: px2vw(30);
                color: #2C2C2C;
                font-weight: bold;
                line-height: 1;
            }
        }
        .result-header {
            margin-top: px2vw(105);
            margin-bottom: px2vw(9);
            text-align: center;
            img {
                width: px2vw(108);
                height: px2vw(90);
            }

        }
        .result-title {
            color: #2C2C2C;
            font-family: HelloFont WenYiHei;
            font-weight: 400;
            font-style: Regular;
            font-size: px2vw(75);
            leading-trim: NONE;
            line-height: px2vw(100);
            letter-spacing: 10%;
            text-align: center;
        }
        .result-title2 {
            color: #374151;
            font-family: Fotor HelloFont GongYiTi;
            font-weight: 400;
            font-style: Regular;
            font-size: px2vw(20);
            leading-trim: NONE;
            line-height: 100%;
            letter-spacing: 10%;
            margin-top: px2vw(15);
            margin-bottom: px2vw(20);
            text-align: center;
        }
        .result-content {
            background: rgba(255, 250, 231, 0.95);
            width: px2vw(605);
            height: px2vw(714);
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            margin: auto;
            .result-content-main {
                width: px2vw(559);
                height: px2vw(559);
            }
            .result-content-yz1 {
                position: absolute;
                bottom: px2vw(56);
                right: px2vw(107);
                width: px2vw(63);
                height: px2vw(47);
            }
            .result-content-yz2 {
                position: absolute;
                bottom: px2vw(25);
                right: px2vw(53);
                width: px2vw(54);
                height: px2vw(45);
            }

        }
        .result-no {
            padding-right: px2vw(245);
            margin: px2vw(6) 0 0;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            >span:nth-child(1) {
                color: #856753;
                font-family: PingFang SC;
                font-weight: 400;
                font-style: Regular;
                font-size: px2vw(12);
                leading-trim: NONE;
                line-height: 100%;
                letter-spacing: 0%;
            }
            >span:nth-child(2) {
                color: #824B28;
                font-family: Gotham;
                font-weight: 400;
                font-style: Bold;
                font-size: px2vw(18);
                leading-trim: NONE;
                line-height: 100%;
                letter-spacing: 0%;
            }

        }
        .result-qrcode {
            padding-left: px2vw(230);
            margin: 0 0 px2vw(5);
            width: px2vw(95);
            height: px2vw(95);
            >img {
                width: px2vw(95);
                height: px2vw(95);
            }
        }
        .result-copyright {
            font-family: Source Han Sans SC;
            font-weight: 500;
            font-style: Medium;
            font-size: px2vw(18);
            leading-trim: NONE;
            letter-spacing: 0%;
            color: #374151;
            >p {
                line-height: px2vw(22);
                text-align: center;
            }
        }
        .result-footer {
            position: fixed;
            position: fixed;
            bottom: px2vw(20);
            left: px2vw(30);
            right: px2vw(30);
            background: url('@images/juanzhou.png') no-repeat center / 100% 100%;
            height: px2vw(277);
            perspective: 800px;
            .result-footer-3d {
                transform-style: preserve-3d;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100%;
                height: 100%;
                gap: px2vw(10);
                .result-footer-3d__el {
                    background-color: rgba(0, 0, 0, 0.8);
                    width: px2vw(150);
                    height: px2vw(169);
                    transform: rotateX(27deg) scale(1);
                }

            }

        }
    }
</style>
