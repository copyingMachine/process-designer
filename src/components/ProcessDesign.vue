<template>
  <div>
    <div class="scale">
      <a-button @click="scale -= 10" :disabled="scale <= 40" shape="circle">
        <MinusOutlined #icon />
      </a-button>
      <span class="mx-10">{{ scale }}%</span>
      <a-button @click="scale += 10" :disabled="scale >= 150" shape="circle">
        <PlusOutlined #icon />
      </a-button>
    </div>
    <div :style="'transform: scale(' + scale / 100 + '); transform-origin: 50% 0;'">
      <NodeTree :data="$attrs.data" />

      <!--  <process-tree ref="process-tree" @selectedNode="nodeSelected"/>
    </div>
    <el-drawer :title="selectedNode.name" :visible.sync="showConfig"
               :modal-append-to-body="false"
               :size="selectedNode.type === 'CONDITION' ? '600px':'500px'"
               direction="rtl" :modal="false" destroy-on-close>
      <div slot="title">
        <el-input v-model="selectedNode.name" size="medium" v-show="showInput"
                  style="width: 300px" @blur="showInput = false"></el-input>
        <el-link v-show="!showInput" @click="showInput = true" style="font-size: medium">
          <i class="el-icon-edit" style="margin-right: 10px"></i>
          {{selectedNode.name}}
        </el-link>
      </div>
      <div class="node-config-content">
        <node-config/>
      </div>
    </el-drawer> -->
    </div>
  </div>
</template>

<script setup>
// import ProcessTree from './process/ProcessTree.vue'
// import NodeConfig from '../../common/process/config/NodeConfig'
const scale = ref(100)
</script>

<style lang="less" scoped>
.scale {
  z-index: 999;
  position: fixed;
  top: 80px;
  right: 40px;
}
</style>
