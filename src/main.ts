import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { router } from './router';
import vuetify from './plugins/vuetify';
import '@/scss/style.scss';
import '@mdi/font/css/materialdesignicons.css';
import 'vue-draggable-resizable/style.css';
import { PerfectScrollbarPlugin } from 'vue3-perfect-scrollbar';
import VueTablerIcons from 'vue-tabler-icons';
import VueApexCharts from 'vue3-apexcharts';
import { initializeMathRendering } from '@/utils/mathRenderer';
import VueDraggableResizable from 'vue-draggable-resizable';

//i18
import { createI18n } from 'vue-i18n';

import messages from '@/utils/locales/messages';

const i18n = createI18n({
  locale: 'en',
  messages: messages,
  silentTranslationWarn: true,
  silentFallbackWarn: true
});

// Initialize math rendering
initializeMathRendering();

const app = createApp(App);
// Ensure Pinia is registered before router so stores are available in guards
app.use(createPinia());
app.use(router);
app.use(PerfectScrollbarPlugin);
app.use(VueTablerIcons);
app.use(i18n);
app.use(VueApexCharts);
app.component('vue-draggable-resizable', VueDraggableResizable);
app.use(vuetify).mount('#app');
