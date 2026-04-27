<template>
  <div id="app">
    <Header></Header>
    <router-view/>
    <Footer></Footer>
    <GoTop></GoTop>
    <ThemeSwitcher></ThemeSwitcher>
    <ChatWidget></ChatWidget>
    <AppointmentWidget></AppointmentWidget>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
</style>
