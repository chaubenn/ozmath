<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCustomizerStore } from '../../../stores/customizer';
// Icon Imports
import { BrushIcon, SearchIcon, Menu2Icon } from 'vue-tabler-icons';

// dropdown imports
import CustomizerPanel from '../customizer/CustomizerPanel.vue';
import Searchbar from './SearchBarPanel.vue';

const customizer = useCustomizerStore();
const showSearch = ref(false);
const priority = ref(customizer.setHorizontalLayout ? 0 : 0);
const route = useRoute();
const router = useRouter();
const searchQuery = ref('');
const isMethodsList = computed(() => route.path === '/math-methods/qce-problems' || route.path === '/math-methods/extra-problems');
const isSpecialistList = computed(() => route.path === '/specialist-maths/qce-problems' || route.path === '/specialist-maths/extra-problems');

// Dynamic placeholder based on current page
const searchPlaceholder = computed(() => 'Search problems (ID, text, tags)');

function performSearch(query: string) {
  const q = (query || '').trim();
  
  // Handle problem searches
  if (route.path.startsWith('/math-methods/extra-problems')) {
    router.replace({ path: '/math-methods/extra-problems', query: q ? { q } : {} });
    return;
  }
  if (route.path.startsWith('/math-methods/qce-problems')) {
    router.replace({ path: '/math-methods/qce-problems', query: q ? { q } : {} });
    return;
  }
  if (route.path.startsWith('/specialist-maths/extra-problems')) {
    router.replace({ path: '/specialist-maths/extra-problems', query: q ? { q } : {} });
    return;
  }
  if (route.path.startsWith('/specialist-maths/qce-problems')) {
    router.replace({ path: '/specialist-maths/qce-problems', query: q ? { q } : {} });
    return;
  }
}
function searchbox() {
  showSearch.value = !showSearch.value;
}
watch(priority, (newPriority) => {
  // yes, console.log() is a side effect
  priority.value = newPriority;
});
</script>

<template>
  <v-app-bar elevation="0" :priority="priority" height="80">
    <v-btn
      class="hidden-md-and-down text-secondary"
      color="lightsecondary"
      icon
      rounded="sm"
      variant="flat"
      @click.stop="customizer.SET_MINI_SIDEBAR(!customizer.mini_sidebar)"
      size="small"
    >
      <Menu2Icon size="20" stroke-width="1.5" />
    </v-btn>
    <v-btn
      class="hidden-lg-and-up text-secondary ms-3"
      color="lightsecondary"
      icon
      rounded="sm"
      variant="flat"
      @click.stop="customizer.SET_SIDEBAR_DRAWER"
      size="small"
    >
      <Menu2Icon size="20" stroke-width="1.5" />
    </v-btn>

    <!-- search mobile -->
    <v-btn
      class="hidden-lg-and-up text-secondary ms-3"
      color="lightsecondary"
      icon
      rounded="sm"
      variant="flat"
      size="small"
      @click="searchbox"
    >
      <SearchIcon size="17" stroke-width="1.5" />
    </v-btn>

    <v-sheet v-if="showSearch" class="search-sheet v-col-12">
      <Searchbar 
        :closesearch="searchbox" 
        v-model="searchQuery" 
        :disabled="!(isMethodsList || isSpecialistList)"
        :placeholder="searchPlaceholder"
        @search="performSearch"
        @update:modelValue="performSearch"
      />
    </v-sheet>

    <!-- ---------------------------------------------- -->
    <!-- Search part -->
    <!-- ---------------------------------------------- -->
    <v-sheet class="mx-3 v-col-3 v-col-xl-2 v-col-lg-4 d-none d-lg-block">
      <Searchbar 
        v-model="searchQuery" 
        :disabled="!(isMethodsList || isSpecialistList)"
        :placeholder="searchPlaceholder"
        @search="performSearch"
        @update:modelValue="performSearch"
      />
    </v-sheet>

    <!---/Search part -->

    <v-spacer />
    <!-- ---------------------------------------------- -->
    <!---right part -->
    <!-- ---------------------------------------------- -->

    <!-- ---------------------------------------------- -->
    <!-- Theme Customizer -->
    <!-- ---------------------------------------------- -->
    <v-btn 
      icon 
      class="text-secondary mx-3" 
      color="lightsecondary" 
      rounded="sm" 
      size="small" 
      variant="flat" 
      @click.stop="customizer.SET_CUSTOMIZER_DRAWER(!customizer.Customizer_drawer)"
    >
      <BrushIcon stroke-width="1.5" size="22" />
    </v-btn>
  </v-app-bar>
</template>
