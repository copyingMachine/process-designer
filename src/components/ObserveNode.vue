<template>
    <Node placeHolder="请指定抄送人" :type="data.type" v-model:title="data.title" @click="open = true" v-bind="$attrs" />
    <a-drawer v-model:open="open" style="color: red" :title="data.title || '发起人'" width="500">
        <a-form :model="data">
            <a-form-item label="表单权限设置" name="name">
                <a-radio-group v-model:value="data.permission"
                    :options="[{ label: '只读', value: 0 }, { label: '编辑', value: 1 }]" />
            </a-form-item>
            <PersonRule :data="data" hideSelf />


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
