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
        <div class="rain-splash-container">
          <div 
            v-for="i in splashCount" 
            :key="'splash-' + i" 
            class="rain-splash"
            :style="getSplashStyle(i)"
          ></div>
        </div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'thunderstorm'" class="thunderstorm-container">
        <div 
          v-for="i in heavyRainDrops" 
          :key="i" 
          class="rain-drop heavy"
          :style="getRainDropStyle(i, true)"
        ></div>
        <div v-if="showLightning" class="lightning">
          <div class="lightning-flash"></div>
        </div>
        <div class="dark-cloud-overlay"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'snow'" class="snow-container">
        <div 
          v-for="i in snowFlakes" 
          :key="i" 
          class="snow-flake"
          :style="getSnowFlakeStyle(i)"
        >{{ getSnowSymbol(i) }}</div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'fog'" class="fog-container">
        <div class="fog-layer fog-1"></div>
        <div class="fog-layer fog-2"></div>
        <div class="fog-layer fog-3"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'sunny'" class="sun-container">
        <div class="sun-glow"></div>
        <div class="sun-rays">
          <div class="ray" v-for="i in 12" :key="i" :style="getSunRayStyle(i)"></div>
        </div>
        <div class="sun"></div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'partlyCloudy'" class="clouds-container light-clouds">
        <div class="cloud cloud-1" :style="getCloudStyle(1, 0.8)"></div>
        <div class="cloud cloud-2" :style="getCloudStyle(2, 0.9)"></div>
        <div class="cloud cloud-3" :style="getCloudStyle(3, 0.7)"></div>
        <div v-if="timeOfDay === 'day'" class="mini-sun-container">
          <div class="mini-sun"></div>
        </div>
      </div>
    </transition>
    
    <transition name="fade">
      <div v-if="weather === 'cloudy'" class="clouds-container heavy-clouds">
        <div class="cloud cloud-1 large" :style="getCloudStyle(1, 1.2)"></div>
        <div class="cloud cloud-2 large" :style="getCloudStyle(2, 1.1)"></div>
        <div class="cloud cloud-3 large" :style="getCloudStyle(3, 1.3)"></div>
        <div class="cloud cloud-4 large" :style="getCloudStyle(4, 1.0)"></div>
        <div class="cloud cloud-5 large" :style="getCloudStyle(5, 1.15)"></div>
        <div class="cloud-layer top-clouds"></div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'WeatherEffects',
  data() {
    return {
      rainDrops: 80,
      heavyRainDrops: 120,
      snowFlakes: 60,
      splashCount: 30,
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
      const duration = isHeavy ? (0.3 + Math.random() * 0.4) : (0.6 + Math.random() * 0.8)
      const opacity = isHeavy ? (0.7 + Math.random() * 0.3) : (0.5 + Math.random() * 0.3)
      const width = isHeavy ? (2 + Math.random() * 2) : (1.5 + Math.random())
      const height = isHeavy ? (25 + Math.random() * 15) : (15 + Math.random() * 10)
      
      return {
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        opacity: opacity,
        width: `${width}px`,
        height: `${height}px`
      }
    },
    getSplashStyle(index) {
      const left = Math.random() * 100
      const delay = Math.random() * 3
      const size = (3 + Math.random() * 4)
      
      return {
        left: `${left}%`,
        animationDelay: `${delay}s`,
        width: `${size}px`,
        height: `${size}px`
      }
    },
    getSnowFlakeStyle(index) {
      const left = Math.random() * 100
      const delay = Math.random() * 8
      const duration = (4 + Math.random() * 8)
      const size = (8 + Math.random() * 16)
      const opacity = (0.6 + Math.random() * 0.4)
      const sway = (-30 + Math.random() * 60)
      
      return {
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        fontSize: `${size}px`,
        opacity: opacity,
        '--sway-amount': `${sway}px`
      }
    },
    getSnowSymbol(index) {
      const symbols = ['❄', '❅', '❆', '✧', '✦', '❉']
      return symbols[index % symbols.length]
    },
    getCloudStyle(index, scale = 1) {
      const top = (5 + index * 6) + Math.random() * 8
      const animationDuration = (50 + index * 15)
      const finalScale = scale * (0.8 + Math.random() * 0.4)
      const startOffset = -100 + Math.random() * 50
      
      return {
        top: `${top}%`,
        animationDuration: `${animationDuration}s`,
        transform: `scale(${finalScale})`,
        '--start-offset': `${startOffset}%`
      }
    },
    getSunRayStyle(index) {
      const rotation = index * 30
      const opacity = 0.4 + Math.random() * 0.4
      const width = 2 + Math.random() * 3
      
      return {
        transform: `rotate(${rotation}deg)`,
        opacity: opacity,
        width: `${width}px`
      }
    },
    startLightning() {
      const lightningInterval = setInterval(() => {
        if (this.$store.state.weather !== 'thunderstorm') {
          clearInterval(lightningInterval)
          return
        }
        if (Math.random() > 0.6) {
          this.showLightning = true
          setTimeout(() => {
            this.showLightning = false
          }, 200)
          setTimeout(() => {
            if (Math.random() > 0.4) {
              this.showLightning = true
              setTimeout(() => {
                this.showLightning = false
              }, 100)
              setTimeout(() => {
                if (Math.random() > 0.5) {
                  this.showLightning = true
                  setTimeout(() => {
                    this.showLightning = false
                  }, 80)
                }
              }, 150)
            }
          }, 250)
        }
      }, 1500)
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
  transition: opacity 0.6s ease;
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
  overflow: hidden;
}

.rain-drop {
  position: absolute;
  top: -30px;
  width: 2px;
  height: 20px;
  background: linear-gradient(180deg, 
    transparent 0%, 
    rgba(144, 202, 249, 0.4) 30%,
    rgba(100, 181, 246, 0.8) 100%);
  border-radius: 0 0 50% 50%;
  animation: fall linear infinite;
}

.rain-drop.heavy {
  height: 35px;
  background: linear-gradient(180deg, 
    transparent 0%, 
    rgba(66, 165, 245, 0.5) 30%,
    rgba(33, 150, 243, 0.9) 100%);
  box-shadow: 0 0 8px rgba(33, 150, 243, 0.5);
}

@keyframes fall {
  0% {
    transform: translateY(0) translateX(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) translateX(-5px);
    opacity: 0;
  }
}

.rain-splash-container {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50px;
}

.rain-splash {
  position: absolute;
  bottom: 5px;
  border-radius: 50%;
  background: rgba(144, 202, 249, 0.6);
  animation: splash 0.8s ease-out infinite;
}

@keyframes splash {
  0% {
    transform: scale(0);
    opacity: 1;
  }
  50% {
    transform: scale(2);
    opacity: 0.5;
  }
  100% {
    transform: scale(3);
    opacity: 0;
  }
}

.thunderstorm-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.dark-cloud-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 40%;
  background: linear-gradient(180deg, 
    rgba(33, 33, 33, 0.8) 0%, 
    rgba(66, 66, 66, 0.4) 70%,
    transparent 100%);
}

.lightning {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  animation: lightningFlash 0.2s ease;
}

.lightning-flash {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(ellipse at 50% 20%, 
    rgba(255, 255, 255, 0.9) 0%, 
    rgba(200, 230, 255, 0.4) 30%,
    rgba(100, 150, 255, 0.2) 60%,
    transparent 100%);
}

@keyframes lightningFlash {
  0%, 100% { opacity: 0; }
  10%, 30%, 50%, 70% { opacity: 1; }
  20%, 40%, 60%, 80% { opacity: 0.5; }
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
  top: -30px;
  color: white;
  text-shadow: 
    0 0 5px rgba(255, 255, 255, 0.8),
    0 0 10px rgba(200, 220, 255, 0.6),
    0 0 15px rgba(180, 200, 255, 0.4);
  animation: snowfall linear infinite;
  filter: drop-shadow(0 0 3px rgba(255, 255, 255, 0.8));
}

@keyframes snowfall {
  0% {
    transform: translateY(0) rotate(0deg) translateX(0);
    opacity: 0;
  }
  10% {
    opacity: 0.9;
  }
  25% {
    transform: translateY(25vh) rotate(90deg) translateX(30px);
  }
  50% {
    transform: translateY(50vh) rotate(180deg) translateX(-20px);
  }
  75% {
    transform: translateY(75vh) rotate(270deg) translateX(25px);
  }
  90% {
    opacity: 0.7;
  }
  100% {
    transform: translateY(100vh) rotate(360deg) translateX(0);
    opacity: 0;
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
    rgba(220, 220, 220, 0.5),
    rgba(200, 200, 200, 0.4),
    transparent
  );
  animation: fogMove 40s linear infinite;
}

.fog-2 {
  animation-delay: -20s;
  animation-duration: 55s;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(190, 190, 190, 0.4),
    rgba(180, 180, 180, 0.3),
    transparent
  );
}

.fog-3 {
  animation-delay: -10s;
  animation-duration: 65s;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(170, 170, 170, 0.35),
    rgba(160, 160, 160, 0.25),
    transparent
  );
}

@keyframes fogMove {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0%); }
}

.sun-container {
  position: absolute;
  top: 8%;
  right: 12%;
  width: 220px;
  height: 220px;
}

.sun-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, 
    rgba(255, 235, 59, 0.4) 0%, 
    rgba(255, 193, 7, 0.2) 40%,
    transparent 70%);
  border-radius: 50%;
  animation: sunPulse 4s ease-in-out infinite;
}

.sun {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90px;
  height: 90px;
  background: radial-gradient(circle, 
    #fff9c4 0%, 
    #fff176 30%, 
    #ffd54f 60%, 
    #ffb300 100%);
  border-radius: 50%;
  box-shadow: 
    0 0 60px 25px rgba(255, 200, 0, 0.5),
    0 0 100px 50px rgba(255, 150, 0, 0.3),
    0 0 150px 80px rgba(255, 100, 0, 0.15);
  animation: sunPulse 3s ease-in-out infinite;
}

.sun-rays {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 180px;
  height: 180px;
  animation: rotateRays 90s linear infinite;
}

.ray {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 3px;
  height: 120px;
  margin-top: -60px;
  margin-left: -1.5px;
  background: linear-gradient(to bottom, 
    rgba(255, 200, 0, 0.7) 0%, 
    rgba(255, 150, 0, 0.3) 50%,
    transparent 100%);
  transform-origin: center bottom;
  border-radius: 50% 50% 0 0;
}

@keyframes sunPulse {
  0%, 100% { 
    transform: translate(-50%, -50%) scale(1); 
  }
  50% { 
    transform: translate(-50%, -50%) scale(1.15); 
  }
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
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  box-shadow: 
    40px 15px 0 rgba(255, 255, 255, 0.95),
    80px 30px 0 rgba(255, 255, 255, 0.9),
    -30px 20px 0 rgba(255, 255, 255, 0.95),
    -60px 10px 0 rgba(255, 255, 255, 0.9),
    20px -15px 0 rgba(255, 255, 255, 0.85),
    50px -5px 0 rgba(255, 255, 255, 0.8);
  animation: cloudMove linear infinite;
  width: 80px;
  height: 50px;
  filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.1));
}

.cloud::before {
  content: '';
  position: absolute;
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  top: -35px;
  left: 15px;
}

.cloud::after {
  content: '';
  position: absolute;
  width: 75px;
  height: 75px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  top: -45px;
  right: 15px;
}

.cloud.large {
  width: 100px;
  height: 60px;
  box-shadow: 
    50px 20px 0 rgba(255, 255, 255, 0.95),
    100px 35px 0 rgba(255, 255, 255, 0.9),
    -40px 25px 0 rgba(255, 255, 255, 0.95),
    -70px 15px 0 rgba(255, 255, 255, 0.9),
    25px -20px 0 rgba(255, 255, 255, 0.85),
    60px -10px 0 rgba(255, 255, 255, 0.8);
}

.cloud.large::before {
  width: 80px;
  height: 80px;
  top: -50px;
}

.cloud.large::after {
  width: 95px;
  height: 95px;
  top: -60px;
}

.heavy-clouds .cloud {
  background: rgba(140, 140, 140, 0.95);
  box-shadow: 
    40px 15px 0 rgba(140, 140, 140, 0.95),
    80px 30px 0 rgba(120, 120, 120, 0.9),
    -30px 20px 0 rgba(140, 140, 140, 0.95),
    -60px 10px 0 rgba(120, 120, 120, 0.9),
    20px -15px 0 rgba(130, 130, 130, 0.85),
    50px -5px 0 rgba(130, 130, 130, 0.8);
}

.heavy-clouds .cloud::before,
.heavy-clouds .cloud::after {
  background: rgba(140, 140, 140, 0.95);
}

.cloud-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 25%;
  background: linear-gradient(180deg, 
    rgba(100, 100, 100, 0.7) 0%, 
    rgba(120, 120, 120, 0.4) 60%,
    transparent 100%);
}

@keyframes cloudMove {
  0% { left: -300px; }
  100% { left: 100%; }
}

.light-clouds .cloud {
  background: rgba(255, 255, 255, 0.85);
}

.light-clouds .cloud::before,
.light-clouds .cloud::after {
  background: rgba(255, 255, 255, 0.85);
}

.mini-sun-container {
  position: absolute;
  top: 12%;
  right: 20%;
  width: 120px;
  height: 120px;
  z-index: 1;
}

.mini-sun {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background: radial-gradient(circle, 
    #fff9c4 0%, 
    #ffd54f 60%, 
    #ffb300 100%);
  border-radius: 50%;
  box-shadow: 
    0 0 40px 15px rgba(255, 200, 0, 0.4),
    0 0 80px 30px rgba(255, 150, 0, 0.2);
  animation: sunPulse 3s ease-in-out infinite;
}
</style>
