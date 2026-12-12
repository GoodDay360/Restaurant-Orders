import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", redirect: {name: "login"} },
    {
      path: "/login",
      name: "login",
      component: () => import("../views/LoginView/LoginView.vue"),
    },
    {
      path: "/order",
      name: "order",
      component: () => import("../views/OrderView/OrderView.vue"),
    },
    {
      path: "/order-items/:id",
      name: "order-item-detail",
      component: () => import("../views/OrderItemDetailView/OrderItemDetailView.vue"),
    },

    {
      path: "/orderqueue",
      name: "orderqueue",
      component: () => import("../views/OrderQueueView/OrderQueueView.vue"),
    },

    {
      path: "/manager",
      name: "manager",
      component: () => import("../views/ManagerView/ManagerView.vue"),
    },

  ],
})

export default router
