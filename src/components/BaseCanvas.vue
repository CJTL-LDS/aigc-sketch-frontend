<template>
    <canvas ref="baseCanvasRef"></canvas>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as fabric from 'fabric'

const baseCanvasRef = ref<HTMLCanvasElement>()
const canvas = ref<fabric.Canvas>()
const canvasBg = '#FFFFFF';
const brushColor = '#000000';
const brushWidth = 5;
const history = ref<string[]>([]);
const historyIndex = ref(-1);

const initCanvas = () => {
    if (!baseCanvasRef.value) return;
    console.log('baseCanvasRef.value.width', baseCanvasRef.value.width);
    
    canvas.value = new fabric.Canvas(baseCanvasRef.value, {
        isDrawingMode: true,
        width: baseCanvasRef.value.clientWidth,
        height: baseCanvasRef.value.clientHeight,
        backgroundColor: canvasBg,
    })

    // 配置画笔
    updateBrush();

    canvas.value.on('path:created', (e: any) => {
        saveState();
    });
    canvas.value.renderAll();
}

// 更新画笔样式
const updateBrush = () => {
    if (!canvas.value) return;
    canvas.value.freeDrawingBrush = new fabric.PencilBrush(canvas.value);
    canvas.value.freeDrawingBrush.color = brushColor;
    canvas.value.freeDrawingBrush.width = brushWidth;
};


// 保存当前状态
const saveState = () => {
    if (!canvas.value) return;
    
    const json = JSON.stringify(canvas.value.toJSON());
    history.value.splice(historyIndex.value + 1);
    history.value.push(json);
    historyIndex.value = history.value.length - 1;
};

// 清空画布
const clear = () => {
    if (canvas.value) {
        canvas.value.clear();
        canvas.value.backgroundColor = canvasBg;
        canvas.value.renderAll(); // 重新渲染以显示背景
    }
    historyIndex.value = -1;
};

// 撤销操作
const undo = () => {
    if (historyIndex.value <= 0 || !canvas.value) {
        // 已经撤销到最初状态
        clear();
        return;
    }
    
    historyIndex.value--;
    canvas.value.loadFromJSON(history.value[historyIndex.value]).then((canvas) => canvas.requestRenderAll());
};

// 是否可以撤销
const canUndo = () => historyIndex.value >= 0;

const exportBase64 = () => {
  // 方法1：仅导出可见对象（默认PNG）
  const dataURL = canvas.value?.toDataURL?.({
    format: 'png', // 'jpeg'|'png'
    quality: 0.8,  // JPEG质量（0-1）
    multiplier: 2  // 导出2倍尺寸（高清）
  });
  
  console.log(dataURL); // "data:image/png;base64,iVBORw0KGgo..."
  return dataURL;
};

onBeforeUnmount(() => {
    if (canvas.value) {
    canvas.value.dispose();
    }
});


onMounted(initCanvas);


defineExpose({
    clear,
    undo,
    exportBase64
})

</script>

<style scoped lang="scss">
canvas {
    width: 100%;
    height: 100%;
}
</style>