<template>
    <div class="card">
        <div class="header">
            <div v-if="!isEdit" @click="isEdit = true" class=" flex ai-center">
                <UserOutlined v-if="type === 'start'" class="mr-10" />
                <UserAddOutlined v-else-if="type === 'approve'" class="mr-10" />
                <ShareAltOutlined v-else-if="type === 'observe'" class="mr-10" />
                <ShareAltOutlined v-else-if="type === 'condition'" class="mr-10" />
                <PartitionOutlined v-else class="mr-10" />
                <span class="title">{{ title }}</span>
            </div>
            <a-input ref="inputRef" size="small" v-else v-model:value="title" placeHolder="请输入"
                @blur="isEdit = false" />
            <CloseOutlined v-if="closable" class="ml-10" @click="emit('delete')" />

        </div>
        <div class="content" @click="emit('click')">
            <!-- <i :class="leftIcon" v-if="leftIcon"></i> -->
            <span v-if="(content || '').trim() === ''">{{ placeHolder }}</span>
            <div :row="3" :content="content" v-else />
            <RightOutlined />
        </div>
    </div>
</template>
<script setup>
const emit = defineEmits(['delete', 'click'])
const isEdit = ref(false)
const data = {
    start: { color: '#80929c', title: '开始' },
    approve: { color: '#ec8151', title: '审批人' },
    observe: { color: '#5994f3', title: '抄送人' },
    condition: { color: '#1bb782', title: '条件' },
    node: { color: '#728eff', title: '并行路径' },
}
const props = defineProps({
    type: {
        default: 'start'
    },
    color: {
    },
    placeHolder: {
        default: '并行流程分支'
    },
    closable: {
        default: true
    }
})
const computedColor = computed(() => props.color || data[props.type].color)
const title = defineModel('title')
const content = defineModel('content')
const inputRef = ref()
watch(inputRef, el => {
    el && el.focus()
})
</script>
<style lang="less" scoped>
.card {
    width: 190px;
    box-shadow: 0px 0px 5px 0px #d8d8d8;
    height: 80px;
    border-radius: 5px;
    background-color: white;
    overflow: hidden;
    cursor: pointer;

    &:hover {
        box-shadow: 0px 0px 3px 0px v-bind(computedColor);
    }

    .header {
        background-color: v-bind(computedColor);
        padding: 0 10px;
        height: 30px;
        color: white;
        display: grid;
        grid-template-columns: 1fr auto;

        .title:hover {
            text-decoration: underline;
        }
    }

    .content {
        padding: 18px;
        font-size: 14px;
        display: flex;
        justify-content: space-between;

        i {
            position: absolute;
            top: 55%;
            right: 5px;
            font-size: medium;
        }


    }
}
</style>