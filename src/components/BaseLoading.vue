<template>
    <div class="base-loading">
        <img src="@images/loading.png" alt="">
        <span>ai画师正在给您加速生成中</span>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'


</script>

<style scoped lang="scss">
@keyframes rotate {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}
.base-loading {
    position: absolute;
    top: 0;
    left: 0; 
    right: 0;
    bottom: 0;
    z-index: 99;
    background: rgba(53, 53, 53, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    img {
        width: px2vw(196);
        height: px2vw(196);
        animation: rotate 6s linear infinite;
    }
    span {
        font-family: HelloFont WenYiHei;
        font-weight: 400;
        font-style: Regular;
        font-size: px2vw(35);
        leading-trim: NONE;
        line-height: 100%;
        letter-spacing: 0%;
        color: #F4F4F4;
        margin-top: px2vw(49);
    }
}
</style>