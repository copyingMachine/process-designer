<template>
    <Node placeHolder="请指定审批人" :type="data.type" v-model:title="data.title" @click="open = true" v-bind="$attrs" />
    <a-drawer v-model:open="open" style="color: red" :title="data.title || '发起人'" width="500">
        <a-form :model="data" layout="vertical">
            <a-form-item label="表单权限设置" name="name">
                <a-radio-group v-model:value="data.permission"
                    :options="[{ label: '只读', value: 0 }, { label: '编辑', value: 1 }]" />
            </a-form-item>
            <PersonRule :data="data" />
            <a-form-item label="多个审批人时的审批方式" name="mutipleType">
                <a-radio-group v-model:value="data.mutipleType"
                    :options="[{ label: '顺序会签', value: 0 }, { label: '并行会签', value: 1 }, { label: '或签(一人同意即可)', value: 2 }]" />
            </a-form-item>
            <a-form-item label="当审批人为空时" name="isEmpty">
                <a-radio-group v-model:value="data.isEmpty"
                    :options="[{ label: '自动通过', value: 0 }, { label: '自动拒绝', value: 1 }]" />
            </a-form-item>
            <a-form-item label="当审批人与提交人为同一人时" name="isSame">
                <a-radio-group v-model:value="data.isSame"
                    :options="[{ label: '自动通过', value: 0 }, { label: '自己审批', value: 1 }]" />
            </a-form-item>

        </a-form>
    </a-drawer>
</template>
<script setup>
const props = defineProps({
    data: {
        required: true
    }
})
const open = ref(false)
</script>
