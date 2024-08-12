<template>
  <div class="h-100%">
    <div class="flex-center">
      <a-tabs v-model:activeKey="activeKey">
        <a-tab-pane :key="0" tab="① 基础信息"></a-tab-pane>
        <a-tab-pane :key="1" tab="② 审批表单"></a-tab-pane>
        <a-tab-pane :key="2" tab="③ 审批流程"></a-tab-pane>
      </a-tabs>
    </div>

    <!-- <div class="publish">
        <a-button size="mini" @click="preview"><i class="a-icon-view"></i>预览</a-button>
        <a-button size="mini" type="primary" @click="publish"><i class="a-icon-s-promotion"></i>发布</a-button>
      </div> -->
    <div style="overflow: auto; height: calc(100% - 65px)">
      <keep-alive>
        <component :is="components[activeKey]" :data="fromData[activeKey]" />
      </keep-alive>
    </div>

  </div>


</template>

<script setup>
import BaseSetting from '@/components/BaseSetting.vue'
import ProcessDesign from '@/components/ProcessDesign.vue'
import { AntdDesignForm } from 'antd-vue-dynamic-form'
import 'antd-vue-dynamic-form/dist/style.css'
const components = [BaseSetting, AntdDesignForm, ProcessDesign]
const activeKey = ref(0)
const fromData = ref([{}, [], []])

</script>
