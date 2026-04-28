<template>
  <div id="app" :class="themeClass">
    <div class="theme-overlay"></div>
    <div class="theme-particles">
      <div v-for="i in particleCount" :key="i" class="particle" :style="getParticleStyle(i)"></div>
    </div>
    <WeatherEffects></WeatherEffects>
    <Header></Header>
    <router-view/>
    <Footer></Footer>
    <GoTop></GoTop>
    <WeatherControl></WeatherControl>
  </div>
</template>

<script>
import WeatherEffects from './components/WeatherEffects'
import WeatherControl from './components/WeatherControl'

export default {
  name: 'App',
  components: {
    WeatherEffects,
    WeatherControl
  },
  data() {
    return {
      particleCount: 30
    }
  },
  computed: {
    themeClass() {
      return this.$store.getters.getThemeClass
    },
    weather() {
      return this.$store.state.weather
    },
    timeOfDay() {
      return this.$store.state.timeOfDay
    }
  },
  methods: {
    getParticleStyle(index) {
      const left = Math.random() * 100
      const delay = Math.random() * 5
      const duration = (3 + Math.random() * 7)
      const size = (2 + Math.random() * 4)
      const opacity = (0.1 + Math.random() * 0.3)
      
      return {
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        width: `${size}px`,
        height: `${size}px`,
        opacity: opacity
      }
    }
  },
  mounted() {
    this.$store.dispatch('updateTime')
    this.$store.dispatch('getCurrentLocation')
    
    this.timeInterval = setInterval(() => {
      this.$store.dispatch('updateTime')
    }, 60000)
  },
  beforeDestroy() {
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
    }
  }
}
</script>

<style>
* {
  transition: background-color 0.8s ease, color 0.5s ease, border-color 0.5s ease;
}

.theme-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 998;
  transition: all 0.8s ease;
}

.theme-particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 997;
  overflow: hidden;
}

.particle {
  position: absolute;
  top: -20px;
  border-radius: 50%;
  animation: floatUp linear infinite;
}

@keyframes floatUp {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.5;
  }
  90% {
    opacity: 0.3;
  }
  100% {
    transform: translateY(-20px) rotate(360deg);
    opacity: 0;
  }
}

.theme-morning .particle {
  background: radial-gradient(circle, #ffd700 0%, #ffa500 100%);
  box-shadow: 0 0 10px rgba(255, 165, 0, 0.5);
}

.theme-day .particle {
  background: radial-gradient(circle, #87ceeb 0%, #4682b4 100%);
  box-shadow: 0 0 10px rgba(70, 130, 180, 0.5);
}

.theme-afternoon .particle {
  background: radial-gradient(circle, #ff6347 0%, #dc143c 100%);
  box-shadow: 0 0 10px rgba(220, 20, 60, 0.5);
}

.theme-night .particle {
  background: radial-gradient(circle, #e6e6fa 0%, #9370db 100%);
  box-shadow: 0 0 10px rgba(147, 112, 219, 0.5);
}

.theme-morning .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(255, 183, 77, 0.25) 0%, 
    rgba(255, 138, 101, 0.15) 30%,
    rgba(255, 200, 150, 0.1) 60%,
    rgba(255, 255, 255, 0) 100%);
}

.theme-day .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(100, 181, 246, 0.15) 0%, 
    rgba(135, 206, 250, 0.1) 50%,
    rgba(255, 255, 255, 0) 100%);
}

.theme-afternoon .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(255, 87, 34, 0.3) 0%, 
    rgba(255, 152, 0, 0.2) 30%,
    rgba(255, 193, 7, 0.1) 60%,
    rgba(156, 39, 176, 0.15) 100%);
}

.theme-night .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(13, 20, 66, 0.5) 0%, 
    rgba(26, 35, 126, 0.4) 40%,
    rgba(49, 27, 146, 0.3) 70%,
    rgba(74, 20, 140, 0.2) 100%);
}

.theme-weather-rain .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(55, 71, 79, 0.3) 0%, 
    rgba(84, 110, 122, 0.2) 50%,
    rgba(96, 125, 139, 0.1) 100%);
}

.theme-weather-thunderstorm .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(33, 33, 33, 0.5) 0%, 
    rgba(66, 66, 66, 0.4) 50%,
    rgba(97, 97, 97, 0.3) 100%);
}

.theme-weather-snow .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(225, 245, 254, 0.3) 0%, 
    rgba(200, 230, 250, 0.2) 50%,
    rgba(179, 229, 252, 0.1) 100%);
}

.theme-weather-fog .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(207, 216, 220, 0.4) 0%, 
    rgba(189, 189, 189, 0.3) 50%,
    rgba(158, 158, 158, 0.2) 100%);
}

.theme-weather-cloudy .theme-overlay,
.theme-weather-partlyCloudy .theme-overlay {
  background: linear-gradient(180deg, 
    rgba(144, 164, 174, 0.25) 0%, 
    rgba(120, 144, 156, 0.2) 50%,
    rgba(96, 125, 139, 0.1) 100%);
}

.theme-night #header,
.theme-night #header .header-top,
.theme-night #header .header-nav {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%) !important;
  color: #e0e0e0 !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.theme-night #header .header-nav .header-nav-wrapper > li > a {
  color: #b0bec5 !important;
}

.theme-night #header .header-nav .header-nav-wrapper > li > a:hover {
  color: #64b5f6 !important;
}

.theme-night #header .header-nav .header-nav-wrapper > li.active > a {
  color: #42a5f5 !important;
  border-bottom-color: #42a5f5 !important;
}

.theme-night #HomePage #bigData {
  background: linear-gradient(180deg, #16213e 0%, #1a1a2e 100%);
}

.theme-night #HomePage #bigData p {
  color: #90a4ae;
}

.theme-night #HomePage #bigData .bigData-title {
  color: #e0e0e0;
  border-bottom-color: #37474f;
}

.theme-night #HomePage #bigData .bigData-title small {
  color: #78909c;
}

.theme-night #HomePage #customer {
  background: linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 100%);
}

.theme-night #HomePage #customer .customer-title {
  color: #e0e0e0;
}

.theme-night #HomePage #customer .customer-block {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.theme-night #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #16213e 0%, #1a1a2e 100%);
}

.theme-night #HomePage #whyChooseUs .whyChooseUs-title p:first-child {
  color: #e0e0e0;
}

.theme-night #HomePage #whyChooseUs .whyChooseUs-title p:last-child {
  color: #78909c;
}

.theme-night #HomePage #whyChooseUs .server-block {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  border-color: #37474f;
}

.theme-morning #HomePage #bigData {
  background: linear-gradient(180deg, #fff8e1 0%, #ffecb3 50%, #ffe082 100%);
}

.theme-morning #HomePage #customer {
  background: linear-gradient(180deg, #fff3e0 0%, #ffe0b2 100%);
}

.theme-morning #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #fff8e1 0%, #ffecb3 100%);
}

.theme-afternoon #HomePage #bigData {
  background: linear-gradient(180deg, #fff3e0 0%, #ffccbc 50%, #ffab91 100%);
}

.theme-afternoon #HomePage #customer {
  background: linear-gradient(180deg, #ffebee 0%, #ffcdd2 100%);
}

.theme-afternoon #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #fff3e0 0%, #ffccbc 100%);
}

.theme-weather-rain #HomePage #bigData {
  background: linear-gradient(180deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%);
}

.theme-weather-rain #HomePage #customer {
  background: linear-gradient(180deg, #b3e5fc 0%, #81d4fa 100%);
}

.theme-weather-rain #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #e1f5fe 0%, #b3e5fc 100%);
}

.theme-weather-snow #HomePage #bigData {
  background: linear-gradient(180deg, #fafafa 0%, #f5f5f5 50%, #eeeeee 100%);
}

.theme-weather-snow #HomePage #customer {
  background: linear-gradient(180deg, #eceff1 0%, #cfd8dc 100%);
}

.theme-weather-snow #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%);
}

.theme-weather-thunderstorm #HomePage #bigData {
  background: linear-gradient(180deg, #37474f 0%, #263238 50%, #212121 100%);
}

.theme-weather-thunderstorm #HomePage #bigData p {
  color: #b0bec5;
}

.theme-weather-thunderstorm #HomePage #bigData .bigData-title {
  color: #eceff1;
}

.theme-weather-thunderstorm #HomePage #customer {
  background: linear-gradient(180deg, #263238 0%, #212121 100%);
}

.theme-weather-thunderstorm #HomePage #customer .customer-title {
  color: #eceff1;
}

.theme-weather-thunderstorm #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #37474f 0%, #263238 100%);
}

.theme-weather-thunderstorm #HomePage #whyChooseUs .whyChooseUs-title p:first-child {
  color: #eceff1;
}

.theme-weather-fog #HomePage #bigData {
  background: linear-gradient(180deg, #eceff1 0%, #cfd8dc 50%, #b0bec5 100%);
}

.theme-weather-fog #HomePage #customer {
  background: linear-gradient(180deg, #b0bec5 0%, #90a4ae 100%);
}

.theme-weather-fog #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #eceff1 0%, #cfd8dc 100%);
}

.theme-weather-cloudy #HomePage #bigData {
  background: linear-gradient(180deg, #eceff1 0%, #e0e0e0 50%, #bdbdbd 100%);
}

.theme-weather-cloudy #HomePage #customer {
  background: linear-gradient(180deg, #bdbdbd 0%, #9e9e9e 100%);
}

.theme-weather-cloudy #HomePage #whyChooseUs {
  background: linear-gradient(180deg, #e0e0e0 0%, #bdbdbd 100%);
}

#swiper .banner-swiper .swiper-slide-title {
  transition: all 0.8s ease;
  backdrop-filter: blur(5px);
}

.theme-night #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(0, 0, 0, 0.3) 0%, 
    rgba(0, 0, 0, 0.6) 50%,
    rgba(0, 0, 0, 0.8) 100%);
}

.theme-morning #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(255, 183, 77, 0.2) 0%, 
    rgba(255, 138, 101, 0.3) 50%,
    rgba(51, 51, 51, 0.5) 100%);
}

.theme-afternoon #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(255, 87, 34, 0.3) 0%, 
    rgba(255, 152, 0, 0.4) 50%,
    rgba(51, 51, 51, 0.6) 100%);
}

.theme-weather-rain #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(55, 71, 79, 0.3) 0%, 
    rgba(84, 110, 122, 0.4) 50%,
    rgba(51, 51, 51, 0.6) 100%);
}

.theme-weather-thunderstorm #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(33, 33, 33, 0.5) 0%, 
    rgba(66, 66, 66, 0.6) 50%,
    rgba(0, 0, 0, 0.7) 100%);
}

.theme-weather-snow #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(225, 245, 254, 0.2) 0%, 
    rgba(200, 230, 250, 0.3) 50%,
    rgba(51, 51, 51, 0.4) 100%);
}

.theme-weather-fog #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, 
    rgba(207, 216, 220, 0.3) 0%, 
    rgba(189, 189, 189, 0.4) 50%,
    rgba(51, 51, 51, 0.5) 100%);
}

.theme-night #footer {
  background: linear-gradient(180deg, #0f0f1a 0%, #0a0a15 100%);
  color: #90a4ae;
}

.theme-night #footer a {
  color: #64b5f6;
}

.theme-night #footer a:hover {
  color: #42a5f5;
}

.theme-morning #footer {
  background: linear-gradient(180deg, #fff3e0 0%, #ffe0b2 100%);
}

.theme-afternoon #footer {
  background: linear-gradient(180deg, #ffebee 0%, #ffcdd2 100%);
}

.theme-weather-rain #footer {
  background: linear-gradient(180deg, #b3e5fc 0%, #81d4fa 100%);
}

.theme-weather-thunderstorm #footer {
  background: linear-gradient(180deg, #263238 0%, #212121 100%);
  color: #b0bec5;
}

.theme-weather-snow #footer {
  background: linear-gradient(180deg, #eceff1 0%, #cfd8dc 100%);
}

.theme-weather-fog #footer {
  background: linear-gradient(180deg, #b0bec5 0%, #90a4ae 100%);
}

.theme-weather-cloudy #footer {
  background: linear-gradient(180deg, #bdbdbd 0%, #9e9e9e 100%);
}
</style>
