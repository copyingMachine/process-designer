<template>
  <div>
    <a-popover v-model:open="open" title="添加流程节点" trigger="click">
      <template #content>
        <div class="node-select">
          <div class="item" @click="emit('insert', data.approve), open = false">
            <UserAddOutlined class="icon" style="color:rgb(255, 148, 62);" />
            <span>审批人</span>
          </div>
          <div class="item" @click="emit('insert', data.observe), open = false">
            <SendOutlined class="icon" style="color:rgb(50, 150, 250);" />
            <span>抄送人</span>
          </div>
          <div class="item" @click="emit('insert', data.conditionBranch), open = false">
            <ShareAltOutlined class="icon" style="color:rgb(21, 188, 131);" />
            <span>条件分支</span>
          </div>
          <div class="item" @click="emit('insert', data.orBranch), open = false">
            <PartitionOutlined class="icon" style="color:#718dff;" />
            <span>并行分支</span>
          </div>
        </div>
      </template>
      <a-button type="primary" shape="circle">
        <PlusOutlined #icon />
      </a-button>
    </a-popover>
  </div>
</template>

<script setup>
const open = ref(false)
const emit = defineEmits(['insert'])
const data = {
  approve: { type: 'approve', title: '审批人', personType: 0, permission: 0 },
  observe: { type: 'observe', title: '抄送人', personType: 0, permission: 0 },
  condition: { type: 'condition', title: '条件' },
  node: { type: 'node', title: '并行路径' },
  conditionBranch: { type: 'conditionBranch' },
  orBranch: { type: 'orBranch' }
}

</script>

<style lang="less" scoped>
.node-select {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  .item {
    cursor: pointer;
    padding: 10px 15px;
    background-color: #F8F9F9;
    border-radius: 10px;
    display: flex;
    align-items: center;

    &:hover {
      box-shadow: 0 0 6px 2px #d6d6d6;
    }

    .icon {
      font-size: 20px;
      padding: 6px;
      border: 1px solid #dedfdf;
      border-radius: 10px;
      margin-right: 10px;
    }
  }
}
</style>
