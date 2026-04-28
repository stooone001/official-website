<template>
  <div class="weather-control-panel-wrapper">
    <div 
      class="toggle-btn" 
      @click="togglePanel"
      :title="isOpen ? '关闭天气控制面板' : '打开天气控制面板'"
    >
      <span class="glyphicon glyphicon-cog"></span>
      <span class="toggle-text">天气设置</span>
    </div>
    
    <transition name="slide">
      <div v-if="isOpen" class="control-panel">
        <div class="panel-header">
          <h4>🌤️ 天气与时间控制</h4>
          <span class="close-btn" @click="togglePanel">&times;</span>
        </div>
        
        <div class="panel-body">
          <div class="current-status">
            <div class="status-item">
              <span class="status-label">模式:</span>
              <span :class="['status-value', isManualOverride ? 'manual' : 'auto']">
                <span class="status-icon">{{ isManualOverride ? '🔧' : '🤖' }}</span>
                {{ isManualOverride ? '手动模式' : '自动模式' }}
              </span>
            </div>
            <div class="status-item">
              <span class="status-label">当前天气:</span>
              <span :class="['status-value', 'weather-' + weather]">
                <span class="status-icon">{{ getWeatherIcon(weather) }}</span>
                {{ weatherText }}
              </span>
            </div>
            <div class="status-item">
              <span class="status-label">当前时段:</span>
              <span :class="['status-value', 'time-' + timeOfDay]">
                <span class="status-icon">{{ getTimeIcon(timeOfDay) }}</span>
                {{ timeOfDayText }}
              </span>
            </div>
          </div>
          
          <div class="control-section">
            <h5>🌡️ 天气控制</h5>
            <div class="weather-buttons">
              <button 
                v-for="(text, key) in weatherOptions" 
                :key="key"
                :class="['weather-btn', weather === key ? 'active' : '']"
                @click="setWeather(key)"
              >
                <span class="weather-icon-large">{{ getWeatherIcon(key) }}</span>
                <span class="weather-label">{{ text }}</span>
              </button>
            </div>
          </div>
          
          <div class="control-section">
            <h5>⏰ 时间控制</h5>
            <div class="time-buttons">
              <button 
                v-for="(text, key) in timeOptions" 
                :key="key"
                :class="['time-btn', timeOfDay === key ? 'active' : '']"
                @click="setTimeOfDay(key)"
              >
                <span class="time-icon-large">{{ getTimeIcon(key) }}</span>
                <span class="time-label">{{ text }}</span>
              </button>
            </div>
          </div>
          
          <div class="control-section">
            <button class="reset-btn" @click="resetToAuto">
              <span class="glyphicon glyphicon-refresh"></span>
              🔄 恢复自动模式
            </button>
            <p class="hint-text">自动模式会根据系统时间自动切换时段</p>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'WeatherControl',
  data() {
    return {
      isOpen: false,
      weatherOptions: {
        sunny: '晴天',
        partlyCloudy: '多云',
        cloudy: '阴天',
        fog: '雾',
        rain: '下雨',
        thunderstorm: '雷雨',
        snow: '下雪'
      },
      timeOptions: {
        morning: '早晨',
        day: '白天',
        afternoon: '傍晚',
        night: '夜晚'
      }
    }
  },
  computed: {
    isManualOverride() {
      return this.$store.state.isManualOverride
    },
    weather() {
      return this.$store.state.weather
    },
    timeOfDay() {
      return this.$store.state.timeOfDay
    },
    weatherText() {
      return this.weatherOptions[this.weather] || this.weather
    },
    timeOfDayText() {
      return this.timeOptions[this.timeOfDay] || this.timeOfDay
    }
  },
  methods: {
    togglePanel() {
      this.isOpen = !this.isOpen
    },
    setWeather(weather) {
      this.$store.dispatch('setManualWeather', weather)
    },
    setTimeOfDay(timeOfDay) {
      this.$store.dispatch('setManualTimeOfDay', timeOfDay)
    },
    resetToAuto() {
      this.$store.dispatch('resetToAuto')
    },
    getWeatherIcon(weather) {
      const icons = {
        sunny: '☀️',
        partlyCloudy: '⛅',
        cloudy: '☁️',
        fog: '🌫️',
        rain: '🌧️',
        thunderstorm: '⛈️',
        snow: '❄️'
      }
      return icons[weather] || '☀️'
    },
    getTimeIcon(timeOfDay) {
      const icons = {
        morning: '🌅',
        day: '☀️',
        afternoon: '🌇',
        night: '🌙'
      }
      return icons[timeOfDay] || '☀️'
    }
  }
}
</script>

<style>
.weather-control-panel-wrapper {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 999999999 !important;
  pointer-events: auto !important;
}

.toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 25px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.5);
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 500;
  border: none;
  pointer-events: auto !important;
  user-select: none;
}

.toggle-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.6);
}

.toggle-btn:active {
  transform: translateY(-1px) scale(1.02);
}

.toggle-btn .glyphicon {
  font-size: 16px;
  animation: spin 10s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.control-panel {
  position: absolute;
  bottom: 70px;
  right: 0;
  width: 380px;
  max-height: 75vh;
  overflow-y: auto;
  background: linear-gradient(180deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 16px;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(102, 126, 234, 0.2);
  pointer-events: auto !important;
}

.control-panel::-webkit-scrollbar {
  width: 8px;
}

.control-panel::-webkit-scrollbar-track {
  background: rgba(102, 126, 234, 0.1);
  border-radius: 4px;
}

.control-panel::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
}

.control-panel::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #7c8ff0 0%, #8b5cf6 100%);
}

.panel-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 18px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-header h4 {
  margin: 0;
  color: white;
  font-size: 16px;
  font-weight: 600;
}

.close-btn {
  color: white;
  font-size: 28px;
  cursor: pointer;
  opacity: 0.8;
  transition: all 0.2s;
  line-height: 1;
  pointer-events: auto !important;
}

.close-btn:hover {
  opacity: 1;
  transform: scale(1.2);
}

.panel-body {
  padding: 24px;
}

.current-status {
  background: linear-gradient(135deg, #f5f7ff 0%, #e8ebff 100%);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
  border: 1px solid rgba(102, 126, 234, 0.15);
}

.status-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid rgba(102, 126, 234, 0.1);
}

.status-item:last-child {
  border-bottom: none;
}

.status-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
}

.status-value {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.status-value.auto {
  background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
  color: #065f46;
}

.status-value.manual {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #991b1b;
}

.status-icon {
  font-size: 16px;
}

.control-section {
  margin-bottom: 24px;
}

.control-section h5 {
  margin: 0 0 14px 0;
  font-size: 14px;
  color: #374151;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.weather-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.weather-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 8px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  pointer-events: auto !important;
}

.weather-btn:hover {
  border-color: #667eea;
  background: #f5f7ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.weather-btn.active {
  border-color: #667eea;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.weather-btn.active .weather-label {
  color: white;
}

.weather-icon-large {
  font-size: 28px;
  margin-bottom: 6px;
}

.weather-label {
  font-size: 12px;
  color: #374151;
  font-weight: 500;
}

.time-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.time-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 8px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  pointer-events: auto !important;
}

.time-btn:hover {
  border-color: #f59e0b;
  background: #fffbeb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
}

.time-btn.active {
  border-color: #f59e0b;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4);
}

.time-btn.active .time-label {
  color: white;
}

.time-icon-large {
  font-size: 28px;
  margin-bottom: 6px;
}

.time-label {
  font-size: 12px;
  color: #374151;
  font-weight: 500;
}

.reset-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  pointer-events: auto !important;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.reset-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
}

.hint-text {
  text-align: center;
  font-size: 12px;
  color: #9ca3af;
  margin-top: 10px;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter,
.slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.weather-sunny { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); color: #92400e; }
.weather-partlyCloudy { background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); color: #374151; }
.weather-cloudy { background: linear-gradient(135deg, #d1d5db 0%, #9ca3af 100%); color: #1f2937; }
.weather-fog { background: linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%); color: #4b5563; }
.weather-rain { background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); color: #1e40af; }
.weather-thunderstorm { background: linear-gradient(135deg, #c4b5fd 0%, #a78bfa 100%); color: #4c1d95; }
.weather-snow { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); color: #0369a1; }

.time-morning { background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%); color: #9a3412; }
.time-day { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); color: #92400e; }
.time-afternoon { background: linear-gradient(135deg, #fecaca 0%, #fca5a5 100%); color: #991b1b; }
.time-night { background: linear-gradient(135deg, #c4b5fd 0%, #a78bfa 100%); color: #4c1d95; }
</style>
