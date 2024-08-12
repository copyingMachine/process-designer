<template>
    <div class="branch">
        <a-button class="button" shape="round" size="small" @click="add">添加分支</a-button>
        <div class="grid w-100% ">
            <div v-for="(item, index) in data.children" class="item">
                <div class="vertical-line"></div>
                <NodeTree :data="item" :showEnd="false" @change="change(index)" />
                <div class="vertical-line flex-1"></div>
            </div>
        </div>
        <div :class="['line', { showArrow }]"></div>
    </div>

</template>
<script setup>
const emit = defineEmits(['clear'])
const props = defineProps({
    data: {
        required: true
    },
    showArrow: {
        default: true
    }
})
if (!props.data.children) props.data.children = [[{ type: 'condition' }], [{ type: 'condition', isElse: true }]]
function add() {
    const { data } = props
    data.children.splice(-1, 0, [{ type: 'condition' }])
}
function change(index) {
    if (props.data.children.length === 2) return emit('clear')
    props.data.children.splice(index, 1)
}
</script>
<style lang="less" scoped>
.branch {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 6px;
    position: relative;

    .button {
        position: absolute;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 1;
    }

    .grid {
        display: grid;
        gap: 30px;
        grid-auto-flow: column;

        .item {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;

            .vertical-line {
                width: 2px;
                height: 40px;
                background: #cacaca;
            }

            &::before,
            &::after {
                content: '';
                position: absolute;
                top: 0;
                left: -15px;
                width: calc(100% + 30px);
                height: 2px;
                background: #cacaca;
                z-index: -1;

            }

            &::after {
                top: 100%;
            }

            &:first-of-type::before,
            &:first-of-type::after {
                width: calc(50% + 15px);
                left: 50%;
            }

            &:last-of-type::before,
            &:last-of-type::after {
                left: -15px;
                width: calc(50% + 15px);

            }
        }
    }

    .line {
        width: 2px;
        height: 80px;
        background: #cacaca;
        position: relative;
        box-sizing: border-box;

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
