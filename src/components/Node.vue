<template>
    <div class="node">
        <Card @delete="change" v-bind="$attrs" />
        <div :class="['line', { showArrow }]">
            <InsertButton class="center" @insert="change" />
        </div>
    </div>
</template>
<script setup>
defineOptions({
    inheritAttrs: false
})
const props = defineProps({
    data: {
    },
    showArrow: {
        default: true
    }
})
const emit = defineEmits(['change'])
function change(e) {
    const data = { data: e }
    data.type = e ? 'insert' : 'delete'
    emit('change', data)
}
function click() {

    console.log(111)
}
</script>
<style lang="less" scoped>
.node {
    display: flex;
    flex-direction: column;
    align-items: center;

    .line {
        width: 2px;
        height: 80px;
        background: #cacaca;
        position: relative;
        box-sizing: border-box;

        .center {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }

        &.showArrow::after {
            content: "";
            position: absolute;
            bottom: 2px;
            left: 50%;
            transform: translate(-50%, 50%);
            border-style: solid;
            border-width: 8px 6px 4px;
            border-color: #CACACA transparent transparent;
        }

    }
}
</style>
