<template>
  <div class="theme-switcher" :class="{ open: isPanelOpen }">
    <button class="toggle-btn" @click="togglePanel">
      <span v-if="!isPanelOpen">🎨</span>
      <span v-else>✕</span>
    </button>
    <div class="panel">
      <h4>主题设置</h4>
      
      <div class="settings-section">
        <label>选择主题</label>
        <div class="theme-options">
          <div 
            v-for="theme in themes" 
            :key="theme.value"
            class="theme-option" 
            :class="{ active: currentTheme === theme.value }"
            :style="{ background: `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%)` }"
            @click="changeTheme(theme.value)"
            :title="theme.name"
          ></div>
        </div>
      </div>

      <div class="settings-section">
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="themeAutoSwitch"
            @change="toggleAutoSwitch"
          >
          <span>开启定时切换</span>
        </label>
      </div>

      <div v-if="themeAutoSwitch" class="settings-section">
        <label>切换间隔（秒）</label>
        <input 
          type="number" 
          v-model.number="switchInterval"
          min="10"
          max="3600"
          @change="updateSwitchInterval"
        >
      </div>

      <div v-if="themeAutoSwitch" class="settings-section">
        <label>选择轮换主题</label>
        <div class="theme-selection">
          <div 
            v-for="theme in themes" 
            :key="theme.value"
            class="theme-selection-item"
            @click="toggleThemeSelection(theme.value)"
          >
            <div 
              class="theme-preview"
              :style="{ background: `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%)` }"
            ></div>
            <span>{{ theme.name }}</span>
            <input 
              type="checkbox" 
              :checked="selectedThemes.includes(theme.value)"
              :disabled="selectedThemes.length <= 1 && selectedThemes.includes(theme.value)"
              @click.stop
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'ThemeSwitcher',
  data() {
    return {
      isPanelOpen: false,
      switchInterval: 60,
      timer: null,
      themes: [
        { name: '默认主题', value: 'default', primaryColor: '#1e73be', secondaryColor: '#474747' },
        { name: '蓝色主题', value: 'blue', primaryColor: '#2962ff', secondaryColor: '#1a237e' },
        { name: '深色主题', value: 'dark', primaryColor: '#64ffda', secondaryColor: '#1e1e1e' },
        { name: '绿色主题', value: 'green', primaryColor: '#00c853', secondaryColor: '#1b5e20' },
        { name: '橙色主题', value: 'orange', primaryColor: '#ff6b35', secondaryColor: '#e65100' }
      ]
    }
  },
  computed: {
    ...mapGetters(['currentTheme', 'themeAutoSwitch', 'themeSwitchInterval', 'selectedThemes'])
  },
  watch: {
    themeAutoSwitch: {
      handler(newVal) {
        if (newVal) {
          this.startAutoSwitch()
        } else {
          this.stopAutoSwitch()
        }
      },
      immediate: true
    },
    themeSwitchInterval: {
      handler(newVal) {
        this.switchInterval = newVal
        if (this.themeAutoSwitch) {
          this.restartAutoSwitch()
        }
      },
      immediate: true
    }
  },
  methods: {
    ...mapActions(['changeTheme', 'toggleAutoSwitch', 'setSwitchInterval', 'setSelectedThemes']),
    togglePanel() {
      this.isPanelOpen = !this.isPanelOpen
    },
    updateSwitchInterval() {
      if (this.switchInterval < 10) this.switchInterval = 10
      if (this.switchInterval > 3600) this.switchInterval = 3600
      this.setSwitchInterval(this.switchInterval)
    },
    toggleThemeSelection(themeValue) {
      const index = this.selectedThemes.indexOf(themeValue)
      if (index > -1) {
        if (this.selectedThemes.length > 1) {
          const newThemes = [...this.selectedThemes]
          newThemes.splice(index, 1)
          this.setSelectedThemes(newThemes)
        }
      } else {
        this.setSelectedThemes([...this.selectedThemes, themeValue])
      }
    },
    startAutoSwitch() {
      if (this.timer) return
      this.timer = setInterval(() => {
        this.switchToNextTheme()
      }, this.switchInterval * 1000)
    },
    stopAutoSwitch() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    },
    restartAutoSwitch() {
      this.stopAutoSwitch()
      this.startAutoSwitch()
    },
    switchToNextTheme() {
      const themes = this.selectedThemes
      const currentIndex = themes.indexOf(this.currentTheme)
      let nextIndex = (currentIndex + 1) % themes.length
      this.changeTheme(themes[nextIndex])
    }
  },
  beforeDestroy() {
    this.stopAutoSwitch()
  }
}
</script>