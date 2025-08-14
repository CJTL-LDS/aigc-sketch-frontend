import { type RouteRecordRaw } from 'vue-router'
export default [
    {
        path: '/',
        name: 'home',
        component: import('@/views/home/index.vue')
    },
    {
        path: '/result',
        name: 'result',
        component: import('@/views/result/index.vue')
    }
] as RouteRecordRaw[]