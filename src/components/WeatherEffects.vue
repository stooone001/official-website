<template>
  <div class="weather-effects">
    <transition name="fade">
      <div v-if="weather === 'rain'" class="rain-container">
        <div 
          v-for="i in rainDrops" 
          :key="i" 
          class="rain-drop"
          :style="getRainDropStyle(i)"
        ></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'thunderstorm'" class="thunderstorm-container">
        <div 
          v-for="i in rainDrops" 
          :key="i" 
          class="rain-drop heavy"
          :style="getRainDropStyle(i, true)"
        ></div>
        <div v-if="showLightning" class="lightning"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'snow'" class="snow-container">
        <div 
          v-for="i in snowFlakes" 
          :key="i" 
          class="snow-flake"
          :style="getSnowFlakeStyle(i)"
        >❄</div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'fog'" class="fog-container">
        <div class="fog-layer fog-1"></div>
        <div class="fog-layer fog-2"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'sunny' && timeOfDay === 'day'" class="sun-container">
        <div class="sun-rays">
          <div class="ray" v-for="i in 8" :key="i" :style="getSunRayStyle(i)"></div>
        </div>
        <div class="sun"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'partlyCloudy'" class="clouds-container">
        <div class="cloud cloud-1" :style="getCloudStyle(1)"></div>
        <div class="cloud cloud-2" :style="getCloudStyle(2)"></div>
        <div class="cloud cloud-3" :style="getCloudStyle(3)"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'cloudy'" class="clouds-container heavy-clouds">
        <div class="cloud cloud-1" :style="getCloudStyle(1)"></div>
        <div class="cloud cloud-2" :style="getCloudStyle(2)"></div>
        <div class="cloud cloud-3" :style="getCloudStyle(3)"></div>
        <div class="cloud cloud-4" :style="getCloudStyle(4)"></div>
        <div class="cloud cloud-5" :style="getCloudStyle(5)"></div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'WeatherEffects',
  data() {
    return {
      rainDrops: 50,
      snowFlakes: 40,
      showLightning: false
    }
  },
  computed: {
    weather() {
      return this.$store.state.weather
    },
    timeOfDay() {
      return this.$store.state.timeOfDay
    }
  },
  watch: {
    weather(newVal) {
      if (newVal === 'thunderstorm') {
        this.startLightning()
      }
    }
  },
  mounted() {
    if (this.weather === 'thunderstorm') {
      this.startLightning()
    }
  },
  methods: {
    getRainDropStyle(index, isHeavy = false) {
      const left = Math.random() * 100
      const delay = Math.random() * 2
      const duration = isHeavy ? (0.5 + Math.random() * 0.5) : (1 + Math.random() * 1)
      const opacity = isHeavy ? (0.6 + Math.random() * 0.4) : (0.4 + Math.random() * 0.3)
      const width = isHeavy ? (2 + Math.random() * 2) : (1 + Math.random())
      
      return {
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        opacity: opacity,
        width: `${width}px`
      }
    },
    getSnowFlakeStyle(index) {
      const left = Math.random() * 100
      const delay = Math.random() * 5
      const duration = (3 + Math.random() * 5)
      const size = (8 + Math.random() * 12)
      const opacity = (0.5 + Math.random() * 0.5)
      
      return {
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        fontSize: `${size}px`,
        opacity: opacity
      }
    },
    getCloudStyle(index) {
      const top = (10 + index * 8) + Math.random() * 10
      const animationDuration = (60 + index * 20)
      const scale = 0.8 + Math.random() * 0.5
      
      return {
        top: `${top}%`,
        animationDuration: `${animationDuration}s`,
        transform: `scale(${scale})`
      }
    },
    getSunRayStyle(index) {
      const rotation = index * 45
      return {
        transform: `rotate(${rotation}deg)`
      }
    },
    startLightning() {
      const lightningInterval = setInterval(() => {
        if (this.$store.state.weather !== 'thunderstorm') {
          clearInterval(lightningInterval)
          return
        }
        if (Math.random() > 0.7) {
          this.showLightning = true
          setTimeout(() => {
            this.showLightning = false
          }, 150)
          setTimeout(() => {
            if (Math.random() > 0.5) {
              this.showLightning = true
              setTimeout(() => {
                this.showLightning = false
              }, 100)
            }
          }, 200)
        }
      }, 2000)
    }
  }
}
</script>

<style scoped>
.weather-effects {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
  overflow: hidden;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.rain-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.rain-drop {
  position: absolute;
  top: -20px;
  width: 2px;
  height: 20px;
  background: linear-gradient(transparent, rgba(174, 194, 224, 0.8));
  animation: fall linear infinite;
}

.rain-drop.heavy {
  height: 30px;
  background: linear-gradient(transparent, rgba(100, 149, 237, 0.9));
}

@keyframes fall {
  to {
    transform: translateY(100vh);
  }
}

.thunderstorm-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.lightning {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.3);
  animation: flash 0.15s ease;
}

@keyframes flash {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}

.snow-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.snow-flake {
  position: absolute;
  top: -20px;
  color: white;
  text-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
  animation: snowfall linear infinite;
}

@keyframes snowfall {
  0% {
    transform: translateY(0) rotate(0deg) translateX(0);
  }
  25% {
    transform: translateY(25vh) rotate(90deg) translateX(20px);
  }
  50% {
    transform: translateY(50vh) rotate(180deg) translateX(-20px);
  }
  75% {
    transform: translateY(75vh) rotate(270deg) translateX(20px);
  }
  100% {
    transform: translateY(100vh) rotate(360deg) translateX(0);
  }
}

.fog-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.fog-layer {
  position: absolute;
  width: 200%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(200, 200, 200, 0.4),
    transparent
  );
  animation: fogMove 30s linear infinite;
}

.fog-2 {
  animation-delay: -15s;
  animation-duration: 40s;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(180, 180, 180, 0.3),
    transparent
  );
}

@keyframes fogMove {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0%); }
}

.sun-container {
  position: absolute;
  top: 10%;
  right: 15%;
  width: 200px;
  height: 200px;
}

.sun {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, #fff59d 0%, #ffd54f 50%, #ff8f00 100%);
  border-radius: 50%;
  box-shadow: 0 0 60px 20px rgba(255, 200, 0, 0.4),
              0 0 100px 40px rgba(255, 150, 0, 0.2);
  animation: sunPulse 4s ease-in-out infinite;
}

.sun-rays {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 160px;
  height: 160px;
  animation: rotateRays 60s linear infinite;
}

.ray {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 100px;
  margin-top: -50px;
  margin-left: -2px;
  background: linear-gradient(to bottom, rgba(255, 200, 0, 0.6), transparent);
  transform-origin: center bottom;
}

@keyframes sunPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.1); }
}

@keyframes rotateRays {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.clouds-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.cloud {
  position: absolute;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  box-shadow: 
    30px 10px 0 rgba(255, 255, 255, 0.9),
    60px 20px 0 rgba(255, 255, 255, 0.8),
    -20px 15px 0 rgba(255, 255, 255, 0.9),
    -50px 5px 0 rgba(255, 255, 255, 0.8);
  animation: cloudMove linear infinite;
}

.cloud::before {
  content: '';
  position: absolute;
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  top: -40px;
  left: 10px;
}

.cloud::after {
  content: '';
  position: absolute;
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  top: -50px;
  right: 10px;
}

.heavy-clouds .cloud {
  background: rgba(150, 150, 150, 0.9);
  box-shadow: 
    30px 10px 0 rgba(150, 150, 150, 0.9),
    60px 20px 0 rgba(130, 130, 130, 0.8),
    -20px 15px 0 rgba(150, 150, 150, 0.9),
    -50px 5px 0 rgba(130, 130, 130, 0.8);
}

.heavy-clouds .cloud::before,
.heavy-clouds .cloud::after {
  background: rgba(150, 150, 150, 0.9);
}

@keyframes cloudMove {
  0% { left: -300px; }
  100% { left: 100%; }
}
</style>
