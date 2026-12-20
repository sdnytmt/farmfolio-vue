import { createRouter, createWebHashHistory } from 'vue-router';
import JournalView from '../views/JournalView.vue';
import AnalyticsView from '../views/AnalyticsView.vue';

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: '/',
            component: JournalView,
        },
        {
            path: '/analytics',
            component: AnalyticsView,
        },
    ],
});

export default router;