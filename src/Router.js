import { createWebHistory, createRouter } from "vue-router";
const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("./pages/index.vue"),
    children: [
      {
        path: "",
        name: "HomeIntro",
        component: () => import("./pages/homePages/Introduction.vue"),
      },
    ],
  },
  {
    path: "/quiz-cards",
    name: "QuizCards",
    component: () => import("./pages/quiz/index.vue"),
  },
  {
    path: "/quiz-cards/:id",
    name: "Quizedata",
    component: () => import("./pages/quiz/QuizPage.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("./components/Page404.vue"),
  },
];

export default createRouter({
  history: createWebHistory(),
  routes: routes,
});
