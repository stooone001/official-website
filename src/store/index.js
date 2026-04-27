import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const state = {
  currentTheme: localStorage.getItem('currentTheme') || 'default',
  themeAutoSwitch: localStorage.getItem('themeAutoSwitch') === 'true',
  themeSwitchInterval: parseInt(localStorage.getItem('themeSwitchInterval')) || 60,
  selectedThemes: JSON.parse(localStorage.getItem('selectedThemes')) || ['default', 'blue']
}

const mutations = {
  SET_THEME(state, theme) {
    state.currentTheme = theme
    localStorage.setItem('currentTheme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  },
  SET_AUTO_SWITCH(state, isOn) {
    state.themeAutoSwitch = isOn
    localStorage.setItem('themeAutoSwitch', isOn.toString())
  },
  SET_SWITCH_INTERVAL(state, interval) {
    state.themeSwitchInterval = interval
    localStorage.setItem('themeSwitchInterval', interval.toString())
  },
  SET_SELECTED_THEMES(state, themes) {
    state.selectedThemes = themes
    localStorage.setItem('selectedThemes', JSON.stringify(themes))
  }
}

const actions = {
  changeTheme({ commit }, theme) {
    commit('SET_THEME', theme)
  },
  toggleAutoSwitch({ commit, state }, isOn) {
    commit('SET_AUTO_SWITCH', isOn)
  },
  setSwitchInterval({ commit }, interval) {
    commit('SET_SWITCH_INTERVAL', interval)
  },
  setSelectedThemes({ commit }, themes) {
    commit('SET_SELECTED_THEMES', themes)
  }
}

const getters = {
  currentTheme: state => state.currentTheme,
  themeAutoSwitch: state => state.themeAutoSwitch,
  themeSwitchInterval: state => state.themeSwitchInterval,
  selectedThemes: state => state.selectedThemes
}

export default new Vuex.Store({
  state,
  mutations,
  actions,
  getters
})