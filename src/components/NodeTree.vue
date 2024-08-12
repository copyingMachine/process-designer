<template>
    <div class="NodeTree">
        <template v-for="(item, index) in data" :data="item">
            <StartNode v-if="item.type === 'start'" @change="change($event, index, data)" :data="item"
                :showArrow="item.showArrow" />
            <ApproveNode v-else-if="item.type === 'approve'" :data="item" @change="change($event, index, data)"
                :showArrow="item.showArrow" />
            <ObserveNode v-else-if="item.type === 'observe'" :data="item" @change="change($event, index, data)"
                :showArrow="item.showArrow" />
            <ConditionNode v-else-if="item.type === 'condition'" :showArrow="item.showArrow" :data="item"
                @change="change($event, index, data)" />
            <ConditionBranch v-else-if="item.type === 'conditionBranch'" :showArrow="item.showArrow" :data="item"
                @clear="data.splice(index, 1)" />
            <OrBranch v-else-if="item.type === 'orBranch'" :data="item" />
            <Node v-else :data="item" v-model:title="item.title" :showArrow="item.showArrow"
                @change="change($event, index, data)" />
        </template>
        <div class="end" v-if="showEnd">流程结束</div>

    </div>
</template>
<script setup>
const emit = defineEmits(['change'])
const props = defineProps({
    data: {
        required: true,
        type: Array
    },
    showEnd: {
        default: true
    }

})
if (!props.data.length) {
    props.data.push({ type: 'start', title: '发起人' })
}
// watch(() => props.data.length, () => computShowArrow(), { immediate: true })
watchEffect(() => computShowArrow())
function computShowArrow(arr = props.data) {
    arr.forEach((item, index) => {
        item.showArrow = true
        if (item.type === 'conditionBranch' || item.type === 'orBranch') {
            arr[index - 1].showArrow = false
        }
        if ((index + 1) === arr.length && !props.showEnd) {
            item.showArrow = false
        }
    })
}
function change(e, index, data) {
    if (e.type === 'delete') {
        if (data[index].type === 'condition') {
            return emit('change', e)
        }
        data.splice(index, 1)

    } else {
        data.splice(index + 1, 0, e.data)
    }
}
</script>
<style lang="less" scoped>
.NodeTree {
    display: flex;
    flex-direction: column;
    align-items: center;

    .end {
        padding: 10px;
        border-radius: 5px;
        background: #cacaca;
        margin-bottom: 10px;
    }
}
</style>
