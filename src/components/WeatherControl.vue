<template>
  <div class="weather-control-panel">
    <div 
      class="toggle-btn" 
      @click="togglePanel"
      :title="isOpen ? '关闭天气控制面板' : '打开天气控制面板'"
    >
      <span class="glyphicon" :class="isOpen ? 'glyphicon-chevron-up' : 'glyphicon-cog'"></span>
    </div>
    
    <transition name="slide">
      <div v-show="isOpen" class="control-panel">
        <div class="panel-header">
          <h4>天气与时间控制</h4>
          <span class="close-btn" @click="togglePanel">&times;</span>
        </div>
        
        <div class="panel-body">
          <div class="current-status">
            <p>当前模式: <span :class="isManualOverride ? 'manual-mode' : 'auto-mode'">
              {{ isManualOverride ? '手动模式' : '自动模式' }}
            </span></p>
            <p>当前天气: <span class="weather-badge" :class="'weather-' + weather">
              {{ weatherText }}
            </span></p>
            <p>当前时段: <span class="time-badge" :class="'time-' + timeOfDay">
              {{ timeOfDayText }}
            </span></p>
          </div>
          
          <div class="control-section">
            <h5>天气控制</h5>
            <div class="weather-buttons">
              <button 
                v-for="(text, key) in weatherOptions" 
                :key="key"
                :class="['weather-btn', weather === key ? 'active' : '']"
                @click="setWeather(key)"
              >
                <span class="weather-icon">{{ getWeatherIcon(key) }}</span>
                <span class="weather-label">{{ text }}</span>
              </button>
            </div>
          </div>
          
          <div class="control-section">
            <h5>时间控制</h5>
            <div class="time-buttons">
              <button 
                v-for="(text, key) in timeOptions" 
                :key="key"
                :class="['time-btn', timeOfDay === key ? 'active' : '']"
                @click="setTimeOfDay(key)"
              >
                <span class="time-icon">{{ getTimeIcon(key) }}</span>
                <span class="time-label">{{ text }}</span>
              </button>
            </div>
          </div>
          
          <div class="control-section">
            <button class="reset-btn" @click="resetToAuto">
              <span class="glyphicon glyphicon-refresh"></span>
              恢复自动模式
            </button>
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

<style scoped>
.weather-control-panel {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999999;
}

.toggle-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
  font-size: 18px;
}

.toggle-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.control-panel {
  position: absolute;
  bottom: 60px;
  right: 0;
  width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.panel-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-header h4 {
  margin: 0;
  color: white;
  font-size: 14px;
  font-weight: 600;
}

.close-btn {
  color: white;
  font-size: 24px;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.close-btn:hover {
  opacity: 1;
}

.panel-body {
  padding: 20px;
}

.current-status {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
}

.current-status p {
  margin: 8px 0;
  font-size: 13px;
  color: #495057;
}

.manual-mode {
  color: #e74c3c;
  font-weight: 600;
}

.auto-mode {
  color: #27ae60;
  font-weight: 600;
}

.weather-badge,
.time-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-left: 5px;
}

.weather-sunny { background: #ffeaa7; color: #e17055; }
.weather-partlyCloudy { background: #dfe6e9; color: #636e72; }
.weather-cloudy { background: #b2bec3; color: #2d3436; }
.weather-fog { background: #dfe6e9; color: #636e72; }
.weather-rain { background: #74b9ff; color: #0984e3; }
.weather-thunderstorm { background: #a29bfe; color: #6c5ce7; }
.weather-snow { background: #dfe6e9; color: #0984e3; }

.time-morning { background: #fdcb6e; color: #e17055; }
.time-day { background: #ffeaa7; color: #fdcb6e; }
.time-afternoon { background: #fab1a0; color: #e17055; }
.time-night { background: #636e72; color: #dfe6e9; }

.control-section {
  margin-bottom: 20px;
}

.control-section h5 {
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #495057;
  font-weight: 600;
}

.weather-buttons,
.time-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.weather-btn,
.time-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 5px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.weather-btn:hover,
.time-btn:hover {
  border-color: #667eea;
  background: #f8f9ff;
}

.weather-btn.active,
.time-btn.active {
  border-color: #667eea;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.weather-icon,
.time-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.weather-label,
.time-label {
  font-size: 11px;
  color: #495057;
}

.reset-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.reset-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter,
.slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
