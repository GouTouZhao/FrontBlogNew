import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import PartitionView from '../views/PartitionView.vue';
import ProfileView from '../views/ProfileView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/author',
      name: 'author',
      component: () => import('../views/AuthorView.vue')
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfileView
    },
    {
      path: '/privacy-policy',
      name: 'privacy-policy',
      alias: ['/privacy'],
      meta: { hideSidebar: true },
      component: () => import('../views/PrivacyPolicyView.vue')
    },
    {
      path: '/privacy-rights',
      name: 'privacy-rights',
      alias: ['/rights'],
      meta: { hideSidebar: true },
      component: () => import('../views/PrivacyPolicyView.vue')
    },
    {
      path: '/:partition',
      name: 'partition',
      component: PartitionView
    },
    {
      path: '/post',
      name: 'post',
      component: () => import('../views/PostView.vue')
    },
    {
      path: '/article/:id',
      name: 'article',
      component: () => import('../views/ArticleView.vue')
    },
    {
      path: '/apps',
      name: 'apps',
      component: () => import('../views/AppsView.vue')
    },
    {
      path: '/apps/goutou-assistant',
      name: 'goutou-assistant',
      component: () => import('../views/GouTouAssistantView.vue')
    },
    {
      path: '/apps/exam-generator',
      name: 'exam-generator',
      component: () => import('../views/ExamGeneratorView.vue')
    },
    {
      path: '/apps/group-accounting',
      name: 'group-accounting',
      component: () => import('../views/GroupAccountingView.vue')
    },
    {
      path: '/apps/king-random',
      name: 'king-random',
      component: () => import('../views/KingRandomView.vue')
    },
    {
      path: '/apps/wechat-tool',
      name: 'wechat-tool',
      component: () => import('../views/WechatToolView.vue')
    },
    {
      path: '/admin/course',
      name: 'course-admin',
      component: () => import('../views/CourseAdminView.vue')
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0, behavior: 'smooth' };
    }
  }
});

export default router;
