<template>
    <Node :placeHolder="!data.isElse ? '请设置条件' : '其他情况将进入此分支'" title="默认条件" :type="data.type" v-model:title="data.title"
        :closable="!data.isElse" />
</template>
<script setup>
const props = defineProps({
    data: {
        required: true
    },
})
</script>
