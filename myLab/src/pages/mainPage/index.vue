<script setup>
import { ref } from 'vue'

defineProps({
  msg: String,
});

// 调试函数 - 测试点击事件
const handleClick = (title) => {
  console.log(`✅ 点击事件触发 - 内容: ${title}`)
  console.log(`⏰ 触发时间: ${new Date().toLocaleTimeString()}`)
}

// 页面加载时执行
const mainpage = () => {
  console.log("mainPage loaded")
}

mainpage()
</script>

<template>
  <div class="background">
    <!-- 第一部分, 大标题 -->
    <div class="page-container">
      <h1>欢迎来到我的实验室</h1>
      <p>这是我的个人实验室主页，你可以在这里找到关于我和我的项目的信息。</p>
    </div>
    <!-- 第二部分, 关于本项目 -->
    <div class="page-container">
      <h2>关于本项目</h2>
      <p>这个实验室项目旨在展示我的技能和经验。你可以浏览不同的页面以了解更多信息。</p>
    </div>
  </div>
</template>

<style scoped>

.background {
  min-height: 100vh;
  background-image: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('@/assets/background.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-attachment: fixed;
  padding: 40px 0;
}
.page-container {
  max-width: 800px;
  min-height: 200px;
  margin: 0 auto;
  padding: 40px 20px;
  background-color: rgba(0, 0, 0, 0.35);
  color: #f5f5f5;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(2px);
}
</style>
