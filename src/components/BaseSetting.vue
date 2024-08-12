<template>
    <div class="flex-center">
        <a-form class="maxw-800 flex-1" ref="formRef" :model="data" :label-col="{ style: { width: '110px' } }">
            <a-form-item label="流程名称" name="name" required>
                <a-input v-model:value="data.name" placeholder="请输入" />
            </a-form-item>
            <a-form-item label="描述" name="remark">
                <a-textarea v-model:value="data.remark" placeholder="请输入" />
            </a-form-item>
        </a-form>
    </div>
</template>
<script setup>
const props = defineProps({
    data: {
        required: true
    }
})
</script>
<style lang="less" scoped></style>