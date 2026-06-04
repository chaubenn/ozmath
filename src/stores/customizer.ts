import { defineStore } from 'pinia';
import config from '@/config';
import { DirAttrSet } from '@/utils/utils';

// Key for localStorage
const STORAGE_KEY = 'ozmathThemeSettings';

// Load saved settings from localStorage
const loadSettings = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load theme settings:', error);
  }
  return null;
};

// Get initial state from localStorage or config
const savedSettings = loadSettings();

export const useCustomizerStore = defineStore({
  id: 'customizer',
  state: () => ({
    Sidebar_drawer: savedSettings?.Sidebar_drawer ?? config.Sidebar_drawer,
    Customizer_drawer: false, // Always start with customizer closed
    mini_sidebar: savedSettings?.mini_sidebar ?? config.mini_sidebar,
    setHorizontalLayout: savedSettings?.setHorizontalLayout ?? config.setHorizontalLayout, // Horizontal layout
    actTheme: savedSettings?.actTheme ?? config.actTheme,
    fontTheme: savedSettings?.fontTheme ?? config.fontTheme,
    inputBg: savedSettings?.inputBg ?? config.inputBg,
    boxed: savedSettings?.boxed ?? config.boxed,
    isRtl: savedSettings?.isRtl ?? config.isRtl
  }),

  getters: {},
  actions: {
    saveSettings() {
      // Save current state to localStorage (excluding Customizer_drawer)
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        Sidebar_drawer: this.Sidebar_drawer,
        mini_sidebar: this.mini_sidebar,
        setHorizontalLayout: this.setHorizontalLayout,
        actTheme: this.actTheme,
        fontTheme: this.fontTheme,
        inputBg: this.inputBg,
        boxed: this.boxed,
        isRtl: this.isRtl
      }));
    },
    SET_SIDEBAR_DRAWER() {
      this.Sidebar_drawer = !this.Sidebar_drawer;
    },
    SET_MINI_SIDEBAR(payload: boolean) {
      this.mini_sidebar = payload;
      this.saveSettings();
    },
    SET_CUSTOMIZER_DRAWER(payload: boolean) {
      this.Customizer_drawer = payload;
    },

    SET_LAYOUT(payload: boolean) {
      this.setHorizontalLayout = payload;
      this.saveSettings();
    },
    SET_THEME(payload: string) {
      this.actTheme = payload;
      this.saveSettings();
    },
    SET_FONT(payload: string) {
      this.fontTheme = payload;
      this.saveSettings();
    },
    SET_DIRECTION(dir: 'ltr' | 'rtl') {
      this.isRtl = dir === 'rtl';
      DirAttrSet(dir); // Call _setDirAttr to set the direction attribute
      this.saveSettings();
    },
    SET_INPUT_BG(payload: boolean) {
      this.inputBg = payload;
      this.saveSettings();
    },
    SET_BOXED(payload: boolean) {
      this.boxed = payload;
      this.saveSettings();
    }
  }
});
