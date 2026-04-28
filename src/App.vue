<template>
  <div id="app" :class="themeClass">
    <div class="theme-overlay"></div>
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
  computed: {
    themeClass() {
      return this.$store.getters.getThemeClass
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
  transition: background-color 0.8s ease, color 0.5s ease;
}

.theme-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 999;
  transition: all 0.8s ease;
}

.theme-morning .theme-overlay {
  background: linear-gradient(180deg, rgba(255, 183, 77, 0.15) 0%, rgba(255, 138, 101, 0.1) 50%, rgba(255, 200, 150, 0.05) 100%);
}

.theme-day .theme-overlay {
  background: linear-gradient(180deg, rgba(100, 181, 246, 0.1) 0%, rgba(255, 255, 255, 0) 100%);
}

.theme-afternoon .theme-overlay {
  background: linear-gradient(180deg, rgba(255, 138, 101, 0.2) 0%, rgba(255, 112, 67, 0.15) 50%, rgba(186, 104, 200, 0.1) 100%);
}

.theme-night .theme-overlay {
  background: linear-gradient(180deg, rgba(26, 35, 126, 0.3) 0%, rgba(13, 20, 66, 0.4) 100%);
}

.theme-weather-rain .theme-overlay {
  background: linear-gradient(180deg, rgba(100, 120, 150, 0.25) 0%, rgba(80, 100, 130, 0.2) 100%);
}

.theme-weather-thunderstorm .theme-overlay {
  background: linear-gradient(180deg, rgba(50, 50, 80, 0.35) 0%, rgba(30, 30, 50, 0.3) 100%);
}

.theme-weather-snow .theme-overlay {
  background: linear-gradient(180deg, rgba(200, 220, 240, 0.2) 0%, rgba(220, 230, 240, 0.15) 100%);
}

.theme-weather-fog .theme-overlay {
  background: linear-gradient(180deg, rgba(180, 180, 180, 0.3) 0%, rgba(200, 200, 200, 0.2) 100%);
}

.theme-weather-cloudy .theme-overlay,
.theme-weather-partlyCloudy .theme-overlay {
  background: linear-gradient(180deg, rgba(150, 160, 180, 0.15) 0%, rgba(180, 190, 200, 0.1) 100%);
}

.theme-night #header,
.theme-night #header .header-top,
.theme-night #header .header-nav {
  background: #1a1a2e !important;
  color: #e0e0e0 !important;
}

.theme-night #header .header-nav .header-nav-wrapper > li > a {
  color: #e0e0e0 !important;
}

.theme-night #header .header-nav .header-nav-wrapper > li > a:hover {
  color: #64b5f6 !important;
}

.theme-night #HomePage #bigData {
  background: #16213e;
}

.theme-night #HomePage #bigData p {
  color: #b0b0b0;
}

.theme-night #HomePage #bigData .bigData-title {
  color: #e0e0e0;
  border-bottom-color: #3a3a5c;
}

.theme-night #HomePage #customer {
  background: #0f0f1a;
}

.theme-night #HomePage #customer .customer-title {
  color: #e0e0e0;
}

.theme-night #HomePage #customer .customer-block {
  background: #1a1a2e;
}

.theme-night #HomePage #whyChooseUs {
  background: #16213e;
}

.theme-night #HomePage #whyChooseUs .whyChooseUs-title p:first-child {
  color: #e0e0e0;
}

.theme-night #HomePage #whyChooseUs .server-block {
  background: #1a1a2e;
  border-color: #3a3a5c;
}

.theme-morning #HomePage #bigData {
  background: linear-gradient(180deg, #fff8e1 0%, #fff5e6 100%);
}

.theme-morning #HomePage #customer {
  background: #fff3e0;
}

.theme-morning #HomePage #whyChooseUs {
  background: #fff8e1;
}

.theme-afternoon #HomePage #bigData {
  background: linear-gradient(180deg, #fff3e0 0%, #ffe0b2 100%);
}

.theme-afternoon #HomePage #customer {
  background: #ffccbc;
}

.theme-afternoon #HomePage #whyChooseUs {
  background: #fff3e0;
}

.theme-weather-rain #HomePage #bigData {
  background: linear-gradient(180deg, #e3f2fd 0%, #bbdefb 100%);
}

.theme-weather-rain #HomePage #customer {
  background: #b3e5fc;
}

.theme-weather-rain #HomePage #whyChooseUs {
  background: #e1f5fe;
}

.theme-weather-snow #HomePage #bigData {
  background: linear-gradient(180deg, #f5f5f5 0%, #eeeeee 100%);
}

.theme-weather-snow #HomePage #customer {
  background: #fafafa;
}

.theme-weather-snow #HomePage #whyChooseUs {
  background: #f5f5f5;
}

.theme-weather-thunderstorm #HomePage #bigData {
  background: linear-gradient(180deg, #37474f 0%, #263238 100%);
}

.theme-weather-thunderstorm #HomePage #bigData p {
  color: #cfd8dc;
}

.theme-weather-thunderstorm #HomePage #bigData .bigData-title {
  color: #eceff1;
}

.theme-weather-thunderstorm #HomePage #customer {
  background: #263238;
}

.theme-weather-thunderstorm #HomePage #customer .customer-title {
  color: #eceff1;
}

.theme-weather-thunderstorm #HomePage #whyChooseUs {
  background: #37474f;
}

.theme-weather-thunderstorm #HomePage #whyChooseUs .whyChooseUs-title p:first-child {
  color: #eceff1;
}

.theme-weather-fog #HomePage #bigData {
  background: linear-gradient(180deg, #eceff1 0%, #cfd8dc 100%);
}

.theme-weather-fog #HomePage #customer {
  background: #b0bec5;
}

.theme-weather-fog #HomePage #whyChooseUs {
  background: #eceff1;
}

.theme-weather-cloudy #HomePage #bigData {
  background: linear-gradient(180deg, #eceff1 0%, #e0e0e0 100%);
}

.theme-weather-cloudy #HomePage #customer {
  background: #bdbdbd;
}

.theme-weather-cloudy #HomePage #whyChooseUs {
  background: #e0e0e0;
}

#swiper .banner-swiper .swiper-slide-title {
  transition: all 0.8s ease;
}

.theme-night #swiper .banner-swiper .swiper-slide-title {
  background: rgba(0, 0, 0, 0.7);
}

.theme-morning #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, rgba(255, 183, 77, 0.3) 0%, rgba(51, 51, 51, 0.5) 100%);
}

.theme-afternoon #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, rgba(255, 138, 101, 0.4) 0%, rgba(51, 51, 51, 0.5) 100%);
}

.theme-weather-rain #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, rgba(100, 120, 150, 0.4) 0%, rgba(51, 51, 51, 0.6) 100%);
}

.theme-weather-thunderstorm #swiper .banner-swiper .swiper-slide-title {
  background: linear-gradient(180deg, rgba(50, 50, 80, 0.5) 0%, rgba(30, 30, 50, 0.7) 100%);
}
</style>
