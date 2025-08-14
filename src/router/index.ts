import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import { useAuthStore } from "@/stores";
import { getTokenFromLocalStorage } from "@/helpers";
import AboutView from "@/views/AboutView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/about",
      name: "about",
      component: AboutView,
    },
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },
    {
      path: "/interpretes",
      name: "interpretes",
      component: () => import("@/views/InterpreteView.vue"),
      children: [
        { path: "", component: () => import("@/components/Interprete/InterpreteList.vue") },
        { path: "/crear", component: () => import("@/components/Interprete/InterpreteCreate.vue") },
        {
          path: "/editar/:id",
          component: () => import("@/components/Interprete/InterpreteEdit.vue"),
        },
      ],
    },
  ],
});
router.beforeEach(async (to) => {
  const publicPages = ["/", "/login"];
  const authRequired = !publicPages.includes(to.path);
  const authStore = useAuthStore();
  if (authRequired && !getTokenFromLocalStorage()) {
    if (authStore) authStore.logout();
    authStore.returnUrl = to.fullPath;
    return "/login";
  }
});

export default router;
