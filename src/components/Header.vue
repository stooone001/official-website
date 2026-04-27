<<<<<<< Updated upstream
<template>
  <!-- 头部整体盒子 -->
  <div id="header" class="container-fuild">
    <!-- 头部顶部 -->
    <div class="header-top container-fuild hidden-xs">
      <div class="container">
        <div class="server pull-left">
          <span class="glyphicon glyphicon-earphone"></span>{{ phone }}
          <span class="glyphicon glyphicon-envelope"></span>{{ email }}
          <span class="glyphicon glyphicon-time"></span>7x24小时为您服务
        </div>
        <div class="shejiao pull-right">
          <span class="glyphicon glyphicon-hand-right"></span>赶快联系我们吧！
          <span class="glyphicon glyphicon-hand-left"></span>

          <a
            href="https://github.com/neveryu"
            target="_blank"
            style="color: #fc5531; font-size: 18px; cursor: pointer"
            >Github</a
          >
        </div>
      </div>
    </div>
    <!-- 电脑导航 -->
    <div class="header-nav container hidden-xs">
      <!-- 导航logo -->
      <div class="header-nav-logo">
        <img src="@/assets/img/logo_black.png" />
      </div>
      <!-- 导航内容 -->
      <ul class="header-nav-wrapper">
        <li
          v-for="(item, index) in navList"
          :key="index"
          :class="index == navIndex ? 'active' : ''"
          @click="navClick(index, item.name)"
        >
          <router-link :to="item.path">
            {{ item.name }}
            <span
              v-if="item.children.length > 0"
              class="glyphicon glyphicon-menu-down"
            ></span>
            <i class="underline"></i>
          </router-link>
          <dl v-if="item.children.length > 0">
            <dt v-for="(i, n) in item.children" :key="n">
              <router-link :to="i.path">{{ i.name }}</router-link>
            </dt>
          </dl>
        </li>
      </ul>
    </div>
    <!-- 手机导航 -->
    <div class="header-nav-m container-fuild visible-xs">
      <div class="header-nav-m-logo">
        <img
          class="center-block"
          src="@/assets/img/logo_black.png"
          alt="logo"
        />
      </div>
      <!-- 导航栏 -->
      <div class="header-nav-m-menu text-center">
        {{ menuName }}
        <div
          class="header-nav-m-menu-wrapper"
          data-toggle="collapse"
          data-target="#menu"
          @click="menuClick"
        >
          <span :class="menuClass"></span>
        </div>
        <!-- 导航内容 -->
        <ul id="menu" class="header-nav-m-wrapper collapse">
          <li
            v-for="(item, index) in navList"
            :key="index"
            :class="index == navIndex ? 'active' : ''"
            @click="navClick(index, item.name)"
            data-toggle="collapse"
            data-target="#menu"
          >
            <router-link :to="item.path">
              {{ item.name }}
              <i class="underline"></i>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
const phone = import.meta.env.VITE_APP_PHONE
const email = import.meta.env.VITE_APP_EMAIL
const navIndex = ref('')
navIndex.value = sessionStorage.getItem('navIndex')
  ? sessionStorage.getItem('navIndex')
  : 0
const menuName = ref('首页')
const menuClass = ref('glyphicon glyphicon-menu-down')
const navList = [
  {
    name: '首页',
    path: '/',
    children: []
  },
  {
    name: '软件产品',
    path: '/software',
    children: [
      {
        name: '智能小镇管理系统',
        path: '/software/smartTown'
      },
      {
        name: '大数据管理系统',
        path: '/software/bigData'
      }
    ]
  },
  {
    name: '相关服务',
    path: '/service',
    children: []
  },
  {
    name: '新闻动态',
    path: '/newsinformation',
    children: []
  },
  {
    name: '公司介绍',
    path: '/companyintroduction',
    children: []
  },
  {
    name: '工作机会',
    path: '/jobchance',
    children: []
  },
  {
    name: '联系我们',
    path: '/contactus',
    children: []
  }
]
function navClick(index, name) {
  navIndex.value = index
  sessionStorage.setItem('navIndex', index)
  menuName.value = name
}
function menuClick() {
  if (menuClass.value == 'glyphicon glyphicon-menu-down') {
    menuClass.value = 'glyphicon glyphicon-menu-up'
  } else {
    menuClass.value = 'glyphicon glyphicon-menu-down'
  }
}
</script>

<style scoped>
/* 顶部 */
#header {
  background: #f4f4f4;
  transition: all ease 0.6s;
}

#header .header-top {
  height: 50px;
  color: #fff;
  font-size: 12px;
  line-height: 50px;
  background: #474747;
}

/* 顶部的图标 */
#header .header-top span {
  margin: 0 8px;
}

/* 导航栏 */
#header .header-nav {
  height: 110px;
}

/* 导航栏logo */
#header .header-nav .header-nav-logo {
  width: 100px;
  height: 100%;
  float: left;
  position: relative;
}

/* 导航栏logo图片 */
#header .header-nav .header-nav-logo img {
  width: 95px;
  height: 45px;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
}

/* 导航栏 导航容器 */
#header .header-nav-fixed .header-nav-wrapper {
  line-height: 50px;
}

#header .header-nav .header-nav-wrapper {
  line-height: 110px;
  float: right;
  margin: 0;
  max-width: 800px;
}

/* 导航栏 每个导航 */
#header .header-nav .header-nav-wrapper > li {
  float: left;
  margin: 0 15px;
  position: relative;
}

/* 导航栏 每个导航下面的 a 链接 */
#header .header-nav .header-nav-wrapper > li > a {
  color: #000;
  font-size: 15px;
  font-weight: bold;
  padding: 15px 0;
  position: relative;
}

/* 导航栏 每个导航下面的 a 链接的下划线 */
#header .header-nav .header-nav-wrapper > li > a > i {
  display: block;
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: 0;
  height: 2px;
  opacity: 0;
  transition: all 0.6s ease;
  background-color: #1e73be;
}

/* 导航栏 每个导航下面的 a 链接的右侧小三角 */
#header .header-nav .header-nav-wrapper > li > a > span {
  font-size: 12px;
  transition: transform ease 0.5s;
}

/* 导航栏 每个导航下面的 a 链接 鼠标滑上去的样式 */
#header .header-nav .header-nav-wrapper > li > a:hover {
  color: #1e73be;
  text-decoration: none;
}

/* 导航栏 每个导航下面的 a 链接 鼠标滑上去下划线的样式 */
#header .header-nav .header-nav-wrapper > li > a:hover .underline {
  opacity: 1;
  width: 100%;
  left: 0;
}

/* 导航栏 每个导航下面的 a 链接 鼠标滑上去三角标的样式 */
#header .header-nav .header-nav-wrapper > li > a:hover span {
  transform: rotate(180deg);
}

/* 导航栏 每个导航下面的 a 链接 鼠标点击后的样式 */
#header .header-nav .header-nav-wrapper > li.active > a {
  color: #1e73be;
  text-decoration: none;
  border-bottom: 2px solid #1e73be;
}

/* 导航栏 每个导航下面的二级导航容器 */
#header .header-nav .header-nav-wrapper > li > dl {
  display: none;
  position: absolute;
  width: 168px;
  top: 80%;
  left: 0;
  z-index: 999999;
  box-shadow: 0 0 3px 1px #ccc;
  background: #fff;
}

/* 导航栏 每个导航下面的二级导航容器的每个导航 */
#header .header-nav .header-nav-wrapper > li > dl > dt {
  width: 100%;
  padding: 10px;
  border-bottom: 1px solid #ccc;
}

/* 导航栏 每个导航下面的二级导航容器的每个导航 当鼠标滑上时的样式*/
#header .header-nav .header-nav-wrapper > li > dl > dt > a:hover {
  text-decoration: none;
}

/* 导航栏 滑上一级导航显示二级导航 */
#header .header-nav .header-nav-wrapper > li:hover dl {
  display: block;
}

#header .header-nav .header-nav-wrapper > li > dl > dt:hover {
  cursor: pointer;
  background: #ccc;
}

@media screen and (max-width: 997px) {
  #header .header-nav-m {
    position: relative;
  }

  /* 导航栏logo容器 */
  #header .header-nav-m .header-nav-m-logo {
    height: 80px;
    position: relative;
  }

  /* 导航栏logo图片 */
  #header .header-nav-m .header-nav-m-logo img {
    width: 95px;
    height: 45px;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
  }

  /* 导航栏  菜单容器 */
  #header .header-nav-m .header-nav-m-menu {
    color: #fff;
    height: 50px;
    font-size: 20px;
    line-height: 50px;
    background: #474747;
    position: relative;
  }

  /* 导航栏 菜单图标 */
  #header .header-nav-m .header-nav-m-menu-wrapper {
    position: absolute;
    top: 50%;
    right: 20px;
    margin-top: -20px;
    width: 50px;
    height: 40px;
    color: #fff;
    z-index: 999999;
    font-size: 12px;
  }

  /* 导航栏 */
  #header .header-nav-m .header-nav-m-wrapper {
    position: absolute;
    top: 50px;
    left: 0;
    width: 100%;
    background: #474747;
    z-index: 9999999;
  }

  /* 导航栏 每个导航 */
  #header .header-nav-m .header-nav-m-wrapper > li {
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid #ccc;
  }

  /* 导航栏 每个导航下面的 a 链接 */
  #header .header-nav-m .header-nav-m-wrapper > li > a {
    color: #fff;
    font-size: 15px;
    font-weight: bold;
    padding: 15px 0;
    position: relative;
  }

  /* 导航栏 每个导航下面的 a 链接的右侧小三角 */
  #header .header-nav .header-nav-wrapper > li > a > span {
    font-size: 10px;
  }
}
</style>

=======
<template>
  <!-- 头部整体盒子 -->
  <div id="header" class="container-fuild">
    <!-- 头部顶部 -->
    <div class="header-top container-fuild hidden-xs">
      <div class="container">
        <div class="server pull-left">
          <span class="glyphicon glyphicon-earphone"></span>888-888-888
          <span class="glyphicon glyphicon-envelope"></span>xxx@163.com
          <span class="glyphicon glyphicon-time"></span>{{ $t('header.serviceTime') }}
        </div>
        <div class="shejiao pull-right">
          <span class="glyphicon glyphicon-hand-right"></span>{{ $t('header.contactUs') }}
          <span class="glyphicon glyphicon-hand-left"></span>
          <!-- 语言切换 -->
          <span class="language-switcher">
            <a 
              href="javascript:void(0)" 
              @click="switchLanguage('zh')" 
              :class="{ active: currentLang === 'zh' }"
            >{{ $t('header.language.zh') }}</a>
            <span class="divider">|</span>
            <a 
              href="javascript:void(0)" 
              @click="switchLanguage('en')" 
              :class="{ active: currentLang === 'en' }"
            >{{ $t('header.language.en') }}</a>
          </span>
          <!-- 搜索入口 -->
          <span class="search-trigger" @click="showSearch = !showSearch">
            <span class="glyphicon glyphicon-search"></span>
          </span>
        </div>
      </div>
    </div>
    <!-- 搜索弹出层 -->
    <div v-if="showSearch" class="search-overlay" @click="closeSearch($event)">
      <div class="search-box">
        <span class="glyphicon glyphicon-remove search-close" @click="showSearch = false"></span>
        <input 
          type="text" 
          v-model="searchKeyword" 
          :placeholder="$t('header.search.placeholder')"
          @input="handleSearch"
          ref="searchInput"
          @keyup.enter="goToFirstResult"
        >
        <div v-if="searchKeyword && searchResults.length > 0" class="search-results">
          <p class="search-result-title">{{ $t('header.search.title') }} ({{ searchResults.length }})</p>
          <ul>
            <li v-for="(item, index) in searchResults" :key="index" @click="goToPage(item)">
              <span class="result-title">{{ item.title }}</span>
              <span class="result-desc">{{ item.desc }}</span>
            </li>
          </ul>
        </div>
        <div v-if="searchKeyword && searchResults.length === 0" class="search-no-results">
          <p>{{ $t('header.search.noResult') }}</p>
        </div>
      </div>
    </div>
    <!-- 电脑导航 -->
    <div class="header-nav container hidden-xs">
      <!-- 导航logo -->
      <div class="header-nav-logo">
        <img src="@/assets/img/logo_black.png">
      </div>
      <!-- 导航内容 -->
      <ul class="header-nav-wrapper">
        <li
          v-for="(item,index) in navList"
          :key="index"
          :class="index==navIndex?'active':''"
          @click="navClick(index,item.name)"
        >
          <router-link :to="item.path">
            {{ item.name }}
            <span v-if="item.children.length>0" class="glyphicon glyphicon-menu-down"></span>
            <i class="underline"></i>
          </router-link>
          <dl v-if="item.children.length>0">
            <dt v-for="(i,n) in item.children" :key="n">
              <router-link :to="i.path">{{ i.name }}</router-link>
            </dt>
          </dl>
        </li>
      </ul>
    </div>
    <!-- 手机导航 -->
    <div class="header-nav-m container-fuild visible-xs">
      <div class="header-nav-m-logo">
        <img class="center-block" src="@/assets/img/logo_black.png" alt="logo">
      </div>
      <!-- 导航栏 -->
      <div class="header-nav-m-menu text-center">
        {{ menuName }}
        <div
          class="header-nav-m-menu-wrapper"
          data-toggle="collapse"
          data-target="#menu"
          @click="menuClick"
        >
          <span :class="menuClass"></span>
        </div>
        <!-- 导航内容 -->
        <ul id="menu" class="header-nav-m-wrapper collapse">
          <li
            v-for="(item,index) in navList"
            :key="index"
            :class="index==navIndex?'active':''"
            @click="navClick(index,item.name)"
            data-toggle="collapse"
            data-target="#menu"
          >
            <router-link :to="item.path">
              {{ item.name }}
              <i class="underline"></i>
            </router-link>
          </li>
          <!-- 手机端语言切换 -->
          <li class="mobile-lang-switch">
            <a href="javascript:void(0)" @click="switchLanguage('zh')" :class="{ active: currentLang === 'zh' }">
              {{ $t('header.language.zh') }}
            </a>
            <span>|</span>
            <a href="javascript:void(0)" @click="switchLanguage('en')" :class="{ active: currentLang === 'en' }">
              {{ $t('header.language.en') }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "Header",
  data() {
    return {
      navIndex: sessionStorage.getItem('navIndex') ? sessionStorage.getItem('navIndex') : 0,
      menuName: this.$i18n.locale === 'zh' ? "首页" : "Home",
      menuClass: "glyphicon glyphicon-menu-down",
      showSearch: false,
      searchKeyword: '',
      searchResults: []
    };
  },
  computed: {
    currentLang() {
      return this.$i18n.locale;
    },
    navList() {
      return [
        {
          name: this.$t('header.nav.home'),
          path: "/",
          children: []
        },
        {
          name: this.$t('header.nav.software'),
          path: "/software",
          children: [
            {
              name: this.$t('header.subNav.smartTown'),
              path: "/software/smartTown"
            },
            {
              name: this.$t('header.subNav.bigData'),
              path: "/software/bigData"
            }
          ]
        },
        {
          name: this.$t('header.nav.service'),
          path: "/service",
          children: []
        },
        {
          name: this.$t('header.nav.news'),
          path: "/newsinformation",
          children: []
        },
        {
          name: this.$t('header.nav.company'),
          path: "/companyintroduction",
          children: []
        },
        {
          name: this.$t('header.nav.job'),
          path: "/jobchance",
          children: []
        },
        {
          name: this.$t('header.nav.contact'),
          path: "/contactus",
          children: []
        }
      ];
    },
    searchData() {
      return [
        {
          title: this.$t('search.pages.home'),
          desc: this.$t('home.bigData.desc1'),
          path: '/',
          keywords: ['首页', 'home', '主页', 'main', 'index']
        },
        {
          title: this.$t('search.pages.software'),
          desc: this.$t('software.smartTown.desc'),
          path: '/software',
          keywords: ['软件', '产品', 'software', 'product', '系统', 'system']
        },
        {
          title: this.$t('search.pages.smartTown'),
          desc: this.$t('software.smartTown.desc'),
          path: '/software/smartTown',
          keywords: ['智能', '小镇', 'smart', 'town', '管理', 'management']
        },
        {
          title: this.$t('search.pages.bigData'),
          desc: this.$t('software.bigData.desc'),
          path: '/software/bigData',
          keywords: ['大数据', 'big', 'data', '数据', '分析', 'analysis']
        },
        {
          title: this.$t('search.pages.service'),
          desc: this.$t('service.subtitle'),
          path: '/service',
          keywords: ['服务', 'service', '定制', 'custom', '外包', 'outsourcing']
        },
        {
          title: this.$t('search.pages.news'),
          desc: this.$t('search.pages.news'),
          path: '/newsinformation',
          keywords: ['新闻', 'news', '动态', 'information']
        },
        {
          title: this.$t('search.pages.company'),
          desc: this.$t('search.pages.company'),
          path: '/companyintroduction',
          keywords: ['公司', 'company', '介绍', 'about', '企业', 'enterprise']
        },
        {
          title: this.$t('search.pages.job'),
          desc: this.$t('search.pages.job'),
          path: '/jobchance',
          keywords: ['工作', 'job', '招聘', 'career', '机会', 'chance']
        },
        {
          title: this.$t('search.pages.contact'),
          desc: this.$t('footer.tel'),
          path: '/contactus',
          keywords: ['联系', 'contact', '电话', 'phone', '邮箱', 'email']
        }
      ];
    }
  },
  watch: {
    showSearch(val) {
      if (val) {
        this.$nextTick(() => {
          if (this.$refs.searchInput) {
            this.$refs.searchInput.focus();
          }
        });
      }
    },
    '$i18n.locale'() {
      this.updateMenuName();
    }
  },
  methods: {
    updateMenuName() {
      if (this.navIndex == 0) {
        this.menuName = this.currentLang === 'zh' ? "首页" : "Home";
      }
    },
    switchLanguage(lang) {
      this.$i18n.locale = lang;
      localStorage.setItem('language', lang);
    },
    navClick(index, name) {
      this.navIndex = index;
      sessionStorage.setItem('navIndex', index);
      this.menuName = name;
    },
    menuClick() {
      if (this.menuClass == "glyphicon glyphicon-menu-down") {
        this.menuClass = "glyphicon glyphicon-menu-up";
      } else {
        this.menuClass = "glyphicon glyphicon-menu-down";
      }
    },
    closeSearch(e) {
      if (e.target.classList.contains('search-overlay') || e.target.classList.contains('search-close')) {
        this.showSearch = false;
        this.searchKeyword = '';
        this.searchResults = [];
      }
    },
    handleSearch() {
      if (!this.searchKeyword || this.searchKeyword.trim() === '') {
        this.searchResults = [];
        return;
      }
      const keyword = this.searchKeyword.toLowerCase();
      this.searchResults = this.searchData.filter(item => {
        return item.title.toLowerCase().includes(keyword) ||
               item.desc.toLowerCase().includes(keyword) ||
               item.keywords.some(k => k.toLowerCase().includes(keyword));
      });
    },
    goToPage(item) {
      this.$router.push(item.path);
      this.showSearch = false;
      this.searchKeyword = '';
      this.searchResults = [];
    },
    goToFirstResult() {
      if (this.searchResults.length > 0) {
        this.goToPage(this.searchResults[0]);
      }
    }
  }
};
</script>
<style scoped>
/* 顶部 */
#header {
  background: #f4f4f4;
  transition: all ease 0.6s;
}
#header .header-top {
  height: 50px;
  color: #fff;
  font-size: 12px;
  line-height: 50px;
  background: #474747;
}
/* 顶部的图标 */
#header .header-top span {
  margin: 0 8px;
}
/* 导航栏 */
#header .header-nav {
  height: 110px;
}
/* 导航栏logo */
#header .header-nav .header-nav-logo {
  width: 100px;
  height: 100%;
  float: left;
  position: relative;
}
/* 导航栏logo图片 */
#header .header-nav .header-nav-logo img {
  width: 95px;
  height: 45px;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
}
/* 导航栏 导航容器 */
#header .header-nav-fixed .header-nav-wrapper {
  line-height: 50px;
}
#header .header-nav .header-nav-wrapper {
  line-height: 110px;
  float: right;
  margin: 0;
  max-width: 800px;
}
/* 导航栏 每个导航 */
#header .header-nav .header-nav-wrapper > li {
  float: left;
  margin: 0 15px;
  position: relative;
}
/* 导航栏 每个导航下面的 a 链接 */
#header .header-nav .header-nav-wrapper > li > a {
  color: #000;
  font-size: 15px;
  font-weight: bold;
  padding: 15px 0;
  position: relative;
}
/* 导航栏 每个导航下面的 a 链接的下划线 */
#header .header-nav .header-nav-wrapper > li > a > i {
  display: block;
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: 0;
  height: 2px;
  opacity: 0;
  transition: all 0.6s ease;
  background-color: #1e73be;
}
/* 导航栏 每个导航下面的 a 链接的右侧小三角 */
#header .header-nav .header-nav-wrapper > li > a > span {
  font-size: 12px;
  transition: transform ease 0.5s;
}
/* 导航栏 每个导航下面的 a 链接 鼠标滑上去的样式 */
#header .header-nav .header-nav-wrapper > li > a:hover {
  color: #1e73be;
  text-decoration: none;
}
/* 导航栏 每个导航下面的 a 链接 鼠标滑上去下划线的样式 */
#header .header-nav .header-nav-wrapper > li > a:hover .underline {
  opacity: 1;
  width: 100%;
  left: 0;
}
/* 导航栏 每个导航下面的 a 链接 鼠标滑上去三角标的样式 */
#header .header-nav .header-nav-wrapper > li > a:hover span {
  transform: rotate(180deg);
}
/* 导航栏 每个导航下面的 a 链接 鼠标点击后的样式 */
#header .header-nav .header-nav-wrapper > li.active > a {
  color: #1e73be;
  text-decoration: none;
  border-bottom: 2px solid #1e73be;
}
/* 导航栏 每个导航下面的二级导航容器 */
#header .header-nav .header-nav-wrapper > li > dl {
  display: none;
  position: absolute;
  width: 168px;
  top: 80%;
  left: 0;
  z-index: 999999;
  box-shadow: 0 0 3px 1px #ccc;
  background: #fff;
}
/* 导航栏 每个导航下面的二级导航容器的每个导航 */
#header .header-nav .header-nav-wrapper > li > dl > dt {
  width: 100%;
  padding: 10px;
  border-bottom: 1px solid #ccc;
}
/* 导航栏 每个导航下面的二级导航容器的每个导航 当鼠标滑上时的样式*/
#header .header-nav .header-nav-wrapper > li > dl > dt > a:hover {
  text-decoration: none;
}
/* 导航栏 滑上一级导航显示二级导航 */
#header .header-nav .header-nav-wrapper > li:hover dl {
  display: block;
}
#header .header-nav .header-nav-wrapper > li > dl > dt:hover {
  cursor: pointer;
  background: #ccc;
}
@media screen and (max-width: 997px) {
  #header .header-nav-m {
    position: relative;
  }
  /* 导航栏logo容器 */
  #header .header-nav-m .header-nav-m-logo {
    height: 80px;
    position: relative;
  }
  /* 导航栏logo图片 */
  #header .header-nav-m .header-nav-m-logo img {
    width: 95px;
    height: 45px;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
  }
  /* 导航栏  菜单容器 */
  #header .header-nav-m .header-nav-m-menu {
    color: #fff;
    height: 50px;
    font-size: 20px;
    line-height: 50px;
    background: #474747;
    position: relative;
  }
  /* 导航栏 菜单图标 */
  #header .header-nav-m .header-nav-m-menu-wrapper {
    position: absolute;
    top: 50%;
    right: 20px;
    margin-top: -20px;
    width: 50px;
    height: 40px;
    color: #fff;
    z-index: 999999;
    font-size: 12px;
  }
  /* 导航栏 */
  #header .header-nav-m .header-nav-m-wrapper {
    position: absolute;
    top: 50px;
    left: 0;
    width: 100%;
    background: #474747;
    z-index: 9999999;
  }
  /* 导航栏 每个导航 */
  #header .header-nav-m .header-nav-m-wrapper > li {
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid #ccc;
  }
  /* 导航栏 每个导航下面的 a 链接 */
  #header .header-nav-m .header-nav-m-wrapper > li > a {
    color: #fff;
    font-size: 15px;
    font-weight: bold;
    padding: 15px 0;
    position: relative;
  }
  /* 导航栏 每个导航下面的 a 链接的右侧小三角 */
  #header .header-nav .header-nav-wrapper > li > a > span {
    font-size: 10px;
  }
  #header .header-nav-m .header-nav-m-wrapper > li.mobile-lang-switch {
    text-align: center;
  }
  #header .header-nav-m .header-nav-m-wrapper > li.mobile-lang-switch a {
    color: #fff;
    text-decoration: none;
  }
  #header .header-nav-m .header-nav-m-wrapper > li.mobile-lang-switch a.active {
    color: #1e73be;
    font-weight: bold;
  }
}
/* 语言切换样式 */
.language-switcher {
  margin-left: 15px;
}
.language-switcher a {
  color: #fff;
  text-decoration: none;
  cursor: pointer;
}
.language-switcher a:hover,
.language-switcher a.active {
  color: #1e73be;
}
.language-switcher .divider {
  color: #999;
  margin: 0 5px;
}
/* 搜索触发按钮 */
.search-trigger {
  margin-left: 15px;
  cursor: pointer;
  color: #fff;
}
.search-trigger:hover {
  color: #1e73be;
}
/* 搜索遮罩层 */
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  z-index: 9999999;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 100px;
}
.search-box {
  width: 600px;
  max-width: 90%;
  background: #fff;
  border-radius: 8px;
  padding: 30px;
  position: relative;
}
.search-close {
  position: absolute;
  top: 15px;
  right: 15px;
  font-size: 20px;
  cursor: pointer;
  color: #999;
}
.search-close:hover {
  color: #333;
}
.search-box input {
  width: 100%;
  padding: 15px 20px;
  font-size: 16px;
  border: 2px solid #eee;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.3s;
}
.search-box input:focus {
  border-color: #1e73be;
}
.search-results {
  margin-top: 20px;
  max-height: 400px;
  overflow-y: auto;
}
.search-result-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}
.search-results ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.search-results li {
  padding: 15px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  transition: background 0.3s;
}
.search-results li:hover {
  background: #f9f9f9;
}
.search-results .result-title {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}
.search-results .result-desc {
  display: block;
  font-size: 13px;
  color: #999;
  line-height: 1.5;
}
.search-no-results {
  margin-top: 20px;
  text-align: center;
  color: #999;
  padding: 30px;
}
@media screen and (max-width: 768px) {
  .search-overlay {
    padding-top: 50px;
  }
  .search-box {
    padding: 20px;
  }
}
</style>
>>>>>>> Stashed changes
