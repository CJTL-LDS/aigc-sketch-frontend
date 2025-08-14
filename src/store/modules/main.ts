import { defineStore } from 'pinia'
import { ref } from 'vue'

const mainStore = defineStore('main', () => {

  const resultImg = ref('')
  const qrcodeImg = ref('')
  const shouldClearCanvas = ref(false)

  const clearCanvas = () => {
    shouldClearCanvas.value = true
  }

  const resetClearCanvas = () => {
    shouldClearCanvas.value = false
  }

  return {
    resultImg, qrcodeImg, shouldClearCanvas, clearCanvas, resetClearCanvas
  }
})

export default mainStore