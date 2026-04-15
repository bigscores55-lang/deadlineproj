import { createRouter, createWebHistory } from "vue-router";
import Main from "@/components/Main.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/main",
    },
    {
      path: "/main",
      name: "Main",
      component: Main,
    },
  ],
});

export default router;
