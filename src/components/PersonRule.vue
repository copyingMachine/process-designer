<template>
    <div class="personRule">
        <div class="title">{{ data.title || '人员' }}规则设置</div>
        <a-radio-group v-model:value="data.personType" :options="hideSelf === false ? options : options.slice(0, -1)" />
        <div class="content">
            <DeptSelect v-if="data.personType === 4" placeholder="选择部门" />
            <PersonSelect v-else-if="data.personType === 0">
                <a-button type="primary" size="small" ghost>选择人员</a-button>
            </PersonSelect>
            <div class="color-gray" v-else-if="data.personType === 1">发起人提交表单时自己选择{{ data.title }}</div>
            <div class="color-gray" v-else-if="data.personType === 3">审批人为发起人所在部门主管</div>
            <div class="color-gray" v-else>发起人自己审批</div>
        </div>
    </div>

</template>
<script setup>
const props = defineProps({
    data: {
        required: true
    },

    hideSelf: {
        default: false
    }
})
const options = [
    { label: '指定人员', value: 0 },
    { label: '发起人自选', value: 1 },
    { label: '部门主管', value: 3 },
    { label: '指定部门主管', value: 4 },
    { label: '发起人自己', value: 2 }

]

</script>
<style lang="less" scoped>
.personRule {
    border-radius: 4px;
    border: 1px solid #dcdfe6;

    .title {
        background-color: #dcdfe6;
        height: 30px;
        line-height: 30px;
        padding: 0 10px;
        margin-bottom: 10px;
    }

    .content {
        margin: 10px;
        padding: 15px 0;
        border-top: 1px solid #dcdfe6;

    }

    :deep(.ant-radio-wrapper) {
        margin: 5px 10px;
    }
}
</style>
