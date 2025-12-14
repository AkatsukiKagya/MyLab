<script>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const petName = ref("Aka's Pet")
const words[] = ref(["hello!", "good day!", "Nice to meet you!"])

welcome() {
  const index = Math.floor(Math.random() * words.length)
  return words[index]
}


</script>

<template lang="zh-cn">
    <!-- 宠物容器 -->
    <div class="pet-container">
        <div class="pet-name">
            {{ petName }}
        <div class="pet">
            
        </div>
        <div class="pet-content">
           
        </div>

    </div>
</template>

<style scoped>

</style>