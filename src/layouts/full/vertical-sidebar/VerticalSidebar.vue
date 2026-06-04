<script setup lang="ts">
import { shallowRef, ref, watch, onMounted } from 'vue';
import { useDisplay } from 'vuetify';
import { useCustomizerStore } from '../../../stores/customizer';
import sidebarItems from './sidebarItem';
import { useRoute } from 'vue-router';

import NavGroup from './NavGroup/NavGroup.vue';
import NavItem from './NavItem/NavItem.vue';
import NavCollapse from './NavCollapse/NavCollapse.vue';
import Logo from '../logo/LogoMain.vue';

const customizer = useCustomizerStore();
const display = useDisplay();
const sidebarMenu = shallowRef(sidebarItems);
const opened = ref<string[]>([]);
const route = useRoute();

function computeOpenedForRoute() {
  const arr: string[] = [];
  // Always open the top-level Subjects group
  if (sidebarMenu.value.find((i: any) => i?.title === 'Subjects')) arr.push('Subjects');

  // If navigating within a subject, keep that group expanded as well
  const path = route.path || '';
  if (path.startsWith('/math-methods')) arr.push('Methods');
  if (path.startsWith('/specialist-maths')) arr.push('Specialist');

  // Preserve any groups that were already opened (so navigating to dashboard doesn't collapse Methods)
  const merged = Array.from(new Set([...(opened.value || []), ...arr]));
  opened.value = merged;
}

// persist opened groups across navigations and reloads
const STORAGE_KEY = 'sidebar_opened_groups';
onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) opened.value = saved;
  } catch {}
  computeOpenedForRoute();
  // Ensure the drawer is visible on desktop widths
  if (display.lgAndUp.value) {
    customizer.Sidebar_drawer = true;
  }
});
watch(opened, (val) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(val)); } catch {}
}, { deep: true });

// recompute on each route change but preserve current expanded state
watch(() => route.path, () => computeOpenedForRoute());

// Re-open the drawer automatically when returning to desktop width
watch(() => display.lgAndUp.value, (isDesktop) => {
  if (isDesktop) customizer.Sidebar_drawer = true;
});
</script>

<template>
  <v-navigation-drawer
    left
    v-model="customizer.Sidebar_drawer"
    elevation="0"
    rail-width="75"
    mobile-breakpoint="md"
    app
    class="leftSidebar"
    :rail="customizer.mini_sidebar"
    expand-on-hover
  >
    <!---Logo part -->

    <div class="pa-5">
      <Logo />
    </div>
    <!-- ---------------------------------------------- -->
    <!---Navigation -->
    <!-- ---------------------------------------------- -->
    <perfect-scrollbar class="scrollnavbar">
      <v-list class="pa-4" v-model:opened="opened">
        <!---Menu Loop -->
        <template v-for="(item, i) in sidebarMenu" :key="i">
          <!---Item Sub Header -->
          <NavGroup :item="item" v-if="item.header" :key="item.title" />
          <!---Item Divider -->
          <v-divider class="my-3" v-else-if="item.divider" />
          <!---If Has Child -->
          <NavCollapse class="leftPadding" :item="item" :level="0" v-else-if="item.children" />
          <!---Single Item-->
          <NavItem :item="item" v-else class="leftPadding" />
          <!---End Single Item-->
        </template>
      </v-list>
    </perfect-scrollbar>
  </v-navigation-drawer>
</template>
