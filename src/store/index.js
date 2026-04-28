import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const state = {
    currentTime: new Date(),
    timeOfDay: 'day',
    weather: 'cloudy',
    weatherData: null,
    location: null,
    isManualOverride: false
}

const getters = {
    timeOfDay: state => state.timeOfDay,
    weather: state => state.weather,
    weatherData: state => state.weatherData,
    location: state => state.location,
    isManualOverride: state => state.isManualOverride,
    getThemeClass: state => {
        return `theme-${state.timeOfDay} theme-weather-${state.weather}`
    }
}

const mutations = {
    SET_CURRENT_TIME(state, time) {
        state.currentTime = time
        const hour = time.getHours()
        if (hour >= 5 && hour < 8) {
            state.timeOfDay = 'morning'
        } else if (hour >= 8 && hour < 17) {
            state.timeOfDay = 'day'
        } else if (hour >= 17 && hour < 20) {
            state.timeOfDay = 'afternoon'
        } else {
            state.timeOfDay = 'night'
        }
    },
    SET_WEATHER(state, weather) {
        state.weather = weather
    },
    SET_WEATHER_DATA(state, data) {
        state.weatherData = data
    },
    SET_LOCATION(state, location) {
        state.location = location
    },
    SET_MANUAL_OVERRIDE(state, isManual) {
        state.isManualOverride = isManual
    },
    SET_TIME_OF_DAY(state, timeOfDay) {
        state.timeOfDay = timeOfDay
    }
}

const actions = {
    updateTime({ commit, state }) {
        if (!state.isManualOverride) {
            commit('SET_CURRENT_TIME', new Date())
        }
    },
    setManualWeather({ commit }, weather) {
        commit('SET_MANUAL_OVERRIDE', true)
        commit('SET_WEATHER', weather)
    },
    setManualTimeOfDay({ commit }, timeOfDay) {
        commit('SET_MANUAL_OVERRIDE', true)
        commit('SET_TIME_OF_DAY', timeOfDay)
    },
    resetToAuto({ commit, dispatch }) {
        commit('SET_MANUAL_OVERRIDE', false)
        dispatch('updateTime')
    },
    async getWeatherByLocation({ commit, state }, { lat, lon }) {
        if (state.isManualOverride) return
        
        try {
            commit('SET_LOCATION', { lat, lon })
        } catch (error) {
            console.error('获取天气失败:', error)
        }
    },
    async getCurrentLocation({ dispatch }) {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    dispatch('getWeatherByLocation', {
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    })
                },
                (error) => {
                    console.log('无法获取位置:', error.message)
                }
            )
        } else {
            console.log('浏览器不支持地理位置')
        }
    }
}

export default new Vuex.Store({
    state,
    getters,
    mutations,
    actions
})
