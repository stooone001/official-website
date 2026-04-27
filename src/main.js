// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'

/* 路由 */
import router from './router'

/* vuex */
import store from './store'

/* axios */
import axios from './api'
import api from './api/api'
Vue.prototype.http = axios;
Vue.prototype.api = api;

/* swiper */
import 'swiper/dist/css/swiper.min.css';

/* 重置样式 */
import './assets/css/reset.min.css'

/* jquery */
import 'jquery'

/* bootstarp */
import './assets/css/bootstrap.min.css'
import './assets/js/bootstrap.min'

/* animate.css */
import 'animate.css'

/* 主题样式 */
import './assets/css/themes.css'

/* 初始化主题 */
const savedTheme = localStorage.getItem('currentTheme') || 'default'
document.documentElement.setAttribute('data-theme', savedTheme)

 
/* 头部组件 */
import Header from './components/Header'
Vue.component(Header.name,Header)


/* 尾部组件 */
import Footer from './components/Footer'
Vue.component(Footer.name,Footer)

/* 回到顶部 */
import GoTop from './components/GoTop'
Vue.component(GoTop.name,GoTop)

/* 主题切换组件 */
import ThemeSwitcher from './components/ThemeSwitcher'
Vue.component(ThemeSwitcher.name,ThemeSwitcher)

/* 在线客服组件 */
import ChatWidget from './components/ChatWidget'
Vue.component(ChatWidget.name,ChatWidget)

/* 在线预约组件 */
import AppointmentWidget from './components/AppointmentWidget'
Vue.component(AppointmentWidget.name,AppointmentWidget)

Vue.config.productionTip = false


router.beforeEach((to, from, next) => {
    if(to.meta.title){
      document.title = to.meta.title
    }
    next();
});


new Vue({
  el: '#app',
  router,
  store,
  components: { App },
  template: '<App/>'
})
