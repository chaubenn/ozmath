<script setup lang="ts">
import { computed } from 'vue';
import { useCustomizerStore } from '@/stores/customizer';
import logoLight from '@/assets/images/logos/OzMath-3.png';
import logoDark from '@/assets/images/logos/OzMath-4.png';

const customizer = useCustomizerStore();

const isDarkMode = computed(() => {
  return (
    customizer.actTheme === 'DarkPurpleTheme' ||
    customizer.actTheme === 'DarkGreenTheme' ||
    customizer.actTheme === 'DarkSpeechBlueTheme' ||
    customizer.actTheme === 'DarkOliveGreenTheme' ||
    customizer.actTheme === 'DarkPinkTheme' ||
    customizer.actTheme === 'DarkYellowTheme' ||
    customizer.actTheme === 'DarkSeaGreenTheme' ||
    customizer.actTheme === 'DarkSupabaseTheme' ||
    customizer.actTheme === 'DarkChristmasTheme' ||
    customizer.actTheme === 'DarkHalloweenTheme' ||
    customizer.actTheme === 'DarkGreyscaleTheme'
  );
});

// Use OzMath-4 for dark mode, OzMath-3 for light mode (imported so Vite handles asset paths)
const logoSrc = computed(() => (isDarkMode.value ? logoDark : logoLight));
</script>
<template>
  <div class="logo">
    <a href="https://ozmath.com" title="OzMath" rel="noopener">
      <img :src="logoSrc" alt="OzMath" style="height: 32px; width: auto;" />
    </a>
  </div>
</template>
