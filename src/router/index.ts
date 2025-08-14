import { createWebHistory, createRouter, type Router } from 'vue-router'
import routes from './routes'
import { storeToRefs } from 'pinia'
import useCommonStore from '@/store/modules/common'


const router: Router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

router.beforeEach(async (to, from, next) => {
  const commonStore = useCommonStore()
  const { configs } = storeToRefs(commonStore)
  if (configs.value) {
    next()
  } else {
    await commonStore.getConfig()
    console.log('configs', configs.value);
    
    next()
  }
})

export default router