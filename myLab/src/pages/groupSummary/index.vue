<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const words = ref("你真以为我会做?")
const message = ref("")
const sayword = () => {
    return words.value
}

const handleClick = () => {
    console.log('✅ 按钮点击，当前词：', sayword())
    message.value = sayword()
}
</script>

<template>
    <div class="sum-container">
        <div class="sum-title">想知道自己的</div>
        <div class="imp-title">群聊定位</div>
        <div class="sum-title">吗？</div>
        <button class="button" @click="handleClick">请点我</button>
        <div class="sum-content">
             {{ message }}
        </div>
    </div>
</template>

<style lang="css" scoped>
.sum-container {
    min-width: 80%;
    min-height: 100%;
    max-width: 800px;
    margin: 0 auto;
    background-color: rgba(0, 100, 255, 0.750);
    padding: 40px 20px;
}
.sum-title {
    font-size: 36px;
    color: #000000;
    font-weight: bold;
    text-align: left;
    margin-bottom: 20px;
}
.imp-title {
    font-size: 36px;
    color: rgb(255, 0, 0, 0.90);
    font-weight: bold;
    text-align: left;
    margin-bottom: 20px;
}

.button {
    background-color: #42b983;
    color: white;
    border: none;
    padding: 10px 20px;
    font-size: 16px;
    border-radius: 5px;
    cursor: pointer;
    margin-bottom: 20px;
    
}
</style>