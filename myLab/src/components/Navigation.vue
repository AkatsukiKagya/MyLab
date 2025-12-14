<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const navItems = ref([
  { id: 0, label: '群聊总结', icon: '🥵', path: '/group-summary'},
  { id: 1, label: '主页', icon: '🏠', path: '/' },
  { id: 2, label: '关于本网站', icon: 'ℹ️', path: '/about-site' },
  { id: 3, label: '关于我个人', icon: '👤', path: '/about-me' },
  { id: 4, label: '注意事项', icon: '⚠️', path: '/notes' },
  { id: 5, label: '联系方式', icon: '✉️', path: '/contact' },
])

const handleNavClick = async (path, label) => {
  if (route.path === path) {
    console.log(`ℹ️ 已在当前路由: ${label}`)
    return
  }
  try {
    await router.push(path)
    console.log(`✅ 导航点击 - ${label}`)
  } catch (err) {
    console.warn('⚠️ 路由跳转失败:', err)
  }
}

const isActive = (path) => {
  return route.path === path
}
</script>

<template>
  <nav class="navbar">
    <div class="navbar-brand">Aka's Lab</div>
    <div class="navbar-menu">
      <div
        v-for="item in navItems"
        :key="item.id"
        class="navbar-item"
        :class="{ active: isActive(item.path) }"
        @click="handleNavClick(item.path, item.label)"
      >
        <span class="navbar-icon">{{ item.icon }}</span>
        <span class="navbar-text">{{ item.label }}</span>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(135deg, #42b983 0%, #359970 100%);
  padding: 0 30px;
  height: 70px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  color: white;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 100;
  box-sizing: border-box;
}

.navbar-brand {
  font-size: 28px;
  font-weight: bold;
  letter-spacing: 2px;
  cursor: pointer;
  transition: transform 0.3s;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.navbar-menu {
  display: flex;
  gap: 10px;
  align-items: center;
}

.navbar-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 500;
}

.navbar-item:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.navbar-item.active {
  background-color: rgba(255, 255, 255, 0.3);
  border-bottom: 3px solid white;
}

.navbar-icon {
  font-size: 18px;
}

.navbar-text {
  white-space: nowrap;
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 15px;
  }

  .navbar-item {
    padding: 8px 12px;
    font-size: 12px;
  }

  .navbar-text {
    display: none;
  }

  .navbar-item:hover .navbar-text {
    display: inline;
    position: absolute;
    top: 70px;
    background-color: rgba(0, 0, 0, 0.8);
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
  }
}
</style>
