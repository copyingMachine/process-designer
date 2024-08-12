<template>
  <a-config-provider :locale="zhCN">
    <Layout />
  </a-config-provider>
</template>
<script setup>
import 'dayjs/locale/zh-cn'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
</script>
<style>
html,
body {
  height: 100%;
  margin: 0;
}

#app {
  height: 100%;
}
</style>
