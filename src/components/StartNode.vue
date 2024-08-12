<template>
    <Node placeHolder="流程从本节点开始" :type="data.type" v-model:title="data.title" :closable="false" />

</template>
<script setup>
const props = defineProps({
    data: {
        required: true
    }
})


</script>
