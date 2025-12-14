<template>
  <!-- 宠物容器 -->
  <div
    ref="petContainer"
    class="web-pet-container"
    :style="containerStyle"
    @click="handleClick"
    @mouseenter="showMenu = true"
    @mouseleave="onMouseLeave"
  >
    <!-- 宠物图片 -->
    <img
      :src="petImage"
      alt="网页宠物"
      class="pet-image"
      :class="{ 'pet-hover': isHovering }"
      @mouseenter="isHovering = true"
      @mouseleave="isHovering = false"
    />

    <!-- 悬浮菜单 -->
    <Transition name="fade">
      <div
        v-if="showMenu"
        class="pet-menu"
        @click.stop
      >
        <div
          v-for="item in menuItems"
          :key="item.id"
          class="menu-item"
          @click="handleMenuItemClick(item)"
        >
          <span class="menu-icon">{{ item.icon }}</span>
          <span class="menu-label">{{ item.label }}</span>
        </div>
      </div>
    </Transition>

    <!-- 对话框 -->
    <Transition name="slide-fade">
      <div
        v-if="showDialog"
        class="pet-dialog"
        :style="dialogStyle"
      >
        <div class="dialog-header">
          <span>{{ dialogTitle }}</span>
          <button class="close-btn" @click="closeDialog">×</button>
        </div>
        <div class="dialog-content">
          {{ dialogContent }}
        </div>
        <div class="dialog-footer" v-if="dialogType === 'confirm'">
          <button class="btn-confirm" @click="confirmDialog">确认</button>
          <button class="btn-cancel" @click="closeDialog">取消</button>
        </div>
      </div>
    </Transition>

    <!-- 气泡对话 -->
    <Transition name="bubble">
      <div
        v-if="showSpeechBubble"
        class="speech-bubble"
        :style="bubbleStyle"
      >
        <div class="bubble-content">{{ speechContent }}</div>
        <div class="bubble-tail"></div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'

// Props定义
const props = defineProps({
  // 宠物图片地址
  petImage: {
    type: String,
    required: true,
    default: '/images/pet-default.png'
  },
  // 初始位置
  position: {
    type: Object,
    default: () => ({ x: 100, y: 100 })
  },
  // 是否可拖拽
  draggable: {
    type: Boolean,
    default: true
  },
  // 菜单项配置
  menuItems: {
    type: Array,
    default: () => [
      { id: 'home', label: '返回首页', icon: '🏠', action: 'navigateHome' },
      { id: 'help', label: '帮助', icon: '❓', action: 'showHelp' },
      { id: 'settings', label: '设置', icon: '⚙️', action: 'showSettings' },
      { id: 'message', label: '发送消息', icon: '💬', action: 'showMessageDialog' },
      { id: 'custom', label: '自定义动作', icon: '✨', action: 'customAction' }
    ]
  },
  // 定时触发的消息列表
  autoMessages: {
    type: Array,
    default: () => [
      '你好呀！欢迎来到我的网站～',
      '需要帮助吗？点我看看吧！',
      '今天过得怎么样？',
      '发现什么有趣的功能了吗？'
    ]
  },
  // 自动说话的间隔（毫秒）
  speakInterval: {
    type: Number,
    default: 30000 // 30秒
  },
  // 气泡显示时间
  bubbleDuration: {
    type: Number,
    default: 3000
  }
})

// Emits定义
const emit = defineEmits([
  'menu-click',
  'dialog-confirm',
  'dialog-cancel',
  'pet-click',
  'speech-show'
])

// Refs
const petContainer = ref(null)
const posX = ref(props.position.x)
const posY = ref(props.position.y)
const showMenu = ref(false)
const showDialog = ref(false)
const showSpeechBubble = ref(false)
const isHovering = ref(false)
const isDragging = ref(false)
const dragStartX = ref(0)
const dragStartY = ref(0)
const elementStartX = ref(0)
const elementStartY = ref(0)

// 响应式数据
const state = reactive({
  dialogType: 'info', // 'info' | 'confirm' | 'custom'
  dialogTitle: '',
  dialogContent: '',
  dialogCallback: null,
  speechContent: '',
  speechTimer: null,
  autoSpeakTimer: null,
  mouseLeaveTimer: null
})

// 计算属性
const containerStyle = computed(() => ({
  left: `${posX.value}px`,
  top: `${posY.value}px`,
  cursor: isDragging.value ? 'grabbing' : (isHovering.value ? 'pointer' : 'grab')
}))

const dialogStyle = computed(() => ({
  bottom: '100%',
  left: '50%',
  transform: 'translateX(-50%)'
}))

const bubbleStyle = computed(() => ({
  bottom: '100%',
  left: '50%',
  transform: 'translateX(-50%)'
}))

// 方法
const handleClick = (event) => {
  emit('pet-click', { x: event.clientX, y: event.clientY })
  
  // 如果不是拖拽结束的点击，显示默认对话框
  if (!isDragging.value) {
    showDefaultDialog()
  }
}

const showDefaultDialog = () => {
  state.dialogType = 'info'
  state.dialogTitle = '网页宠物'
  state.dialogContent = '你好！我是你的网页宠物，有什么可以帮助你的吗？'
  showDialog.value = true
}

const handleMenuItemClick = (item) => {
  emit('menu-click', item)
  
  switch (item.action) {
    case 'navigateHome':
      window.location.href = '/'
      break
    case 'showHelp':
      showHelpDialog()
      break
    case 'showSettings':
      showSettingsDialog()
      break
    case 'showMessageDialog':
      showMessageDialog()
      break
    case 'customAction':
      // 触发自定义动作
      break
    default:
      showCustomDialog(item)
  }
  
  showMenu.value = false
}

const showHelpDialog = () => {
  state.dialogType = 'info'
  state.dialogTitle = '帮助'
  state.dialogContent = '这是网页宠物功能，你可以通过菜单与我互动，或者等待我自动和你说话！'
  showDialog.value = true
}

const showSettingsDialog = () => {
  state.dialogType = 'confirm'
  state.dialogTitle = '设置'
  state.dialogContent = '你想要调整宠物设置吗？'
  state.dialogCallback = () => {
    console.log('设置确认')
  }
  showDialog.value = true
}

const showMessageDialog = () => {
  state.dialogType = 'info'
  state.dialogTitle = '发送消息'
  state.dialogContent = '请输入你想发送的消息：'
  showDialog.value = true
}

const showCustomDialog = (item) => {
  state.dialogType = 'info'
  state.dialogTitle = item.label
  state.dialogContent = `执行动作：${item.label}`
  showDialog.value = true
}

const closeDialog = () => {
  showDialog.value = false
  emit('dialog-cancel')
}

const confirmDialog = () => {
  if (state.dialogCallback) {
    state.dialogCallback()
  }
  showDialog.value = false
  emit('dialog-confirm')
}

const showSpeech = (message) => {
  state.speechContent = message
  showSpeechBubble.value = true
  emit('speech-show', message)
  
  // 清除之前的计时器
  if (state.speechTimer) {
    clearTimeout(state.speechTimer)
  }
  
  // 设置新的计时器
  state.speechTimer = setTimeout(() => {
    showSpeechBubble.value = false
  }, props.bubbleDuration)
}

const speakRandomMessage = () => {
  if (props.autoMessages.length === 0) return
  
  const message = props.autoMessages[
    Math.floor(Math.random() * props.autoMessages.length)
  ]
  showSpeech(message)
}

const initAutoSpeak = () => {
  if (state.autoSpeakTimer) {
    clearInterval(state.autoSpeakTimer)
  }
  
  state.autoSpeakTimer = setInterval(() => {
    speakRandomMessage()
  }, props.speakInterval)
  
  // 首次延迟触发
  setTimeout(() => {
    speakRandomMessage()
  }, 5000)
}

// 拖拽功能
const startDrag = (event) => {
  if (!props.draggable || event.target.closest('.pet-menu, .pet-dialog, .speech-bubble')) {
    return
  }
  
  isDragging.value = true
  dragStartX.value = event.clientX
  dragStartY.value = event.clientY
  elementStartX.value = posX.value
  elementStartY.value = posY.value
  
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
}

const onDrag = (event) => {
  if (!isDragging.value) return
  
  const deltaX = event.clientX - dragStartX.value
  const deltaY = event.clientY - dragStartY.value
  
  posX.value = elementStartX.value + deltaX
  posY.value = elementStartY.value + deltaY
  
  // 限制在视口内
  const maxX = window.innerWidth - 100
  const maxY = window.innerHeight - 100
  
  posX.value = Math.max(0, Math.min(posX.value, maxX))
  posY.value = Math.max(0, Math.min(posY.value, maxY))
}

const stopDrag = () => {
  isDragging.value = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
}

const onMouseLeave = () => {
  // 延迟隐藏菜单，避免快速移出时立即消失
  state.mouseLeaveTimer = setTimeout(() => {
    showMenu.value = false
  }, 300)
}

const clearTimers = () => {
  if (state.speechTimer) clearTimeout(state.speechTimer)
  if (state.autoSpeakTimer) clearInterval(state.autoSpeakTimer)
  if (state.mouseLeaveTimer) clearTimeout(state.mouseLeaveTimer)
}

// 生命周期
onMounted(() => {
  initAutoSpeak()
  
  if (props.draggable) {
    petContainer.value.addEventListener('mousedown', startDrag)
  }
})

onUnmounted(() => {
  clearTimers()
  
  if (props.draggable && petContainer.value) {
    petContainer.value.removeEventListener('mousedown', startDrag)
  }
  
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
})

// 监听属性变化
watch(() => props.speakInterval, () => {
  initAutoSpeak()
})

watch(() => props.position, (newPosition) => {
  posX.value = newPosition.x
  posY.value = newPosition.y
}, { deep: true })

// 暴露方法给父组件
defineExpose({
  showSpeech,
  showDialog: (type, title, content) => {
    state.dialogType = type
    state.dialogTitle = title
    state.dialogContent = content
    showDialog.value = true
  },
  closeDialog,
  moveTo: (x, y) => {
    posX.value = x
    posY.value = y
  }
})
</script>

<style scoped>
.web-pet-container {
  position: fixed;
  z-index: 9999;
  user-select: none;
  touch-action: none;
}

.pet-image {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 3px solid #fff;
}

.pet-image:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.pet-hover {
  filter: brightness(1.1);
}

.pet-menu {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  border-radius: 12px;
  padding: 8px 0;
  min-width: 160px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  margin-bottom: 15px;
  border: 1px solid #e0e0e0;
}

.pet-menu::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 8px solid transparent;
  border-top-color: white;
}

.menu-item {
  padding: 10px 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: background 0.2s;
  white-space: nowrap;
}

.menu-item:hover {
  background: #f5f5f5;
}

.menu-icon {
  font-size: 1.2em;
}

.menu-label {
  font-size: 14px;
  color: #333;
}

.pet-dialog {
  position: absolute;
  background: white;
  border-radius: 16px;
  padding: 0;
  min-width: 280px;
  max-width: 320px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
  margin-bottom: 15px;
  z-index: 10000;
  border: 1px solid #e0e0e0;
}

.dialog-header {
  padding: 16px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 16px 16px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.dialog-content {
  padding: 20px;
  color: #333;
  line-height: 1.5;
  font-size: 15px;
}

.dialog-footer {
  padding: 16px 20px;
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  border-top: 1px solid #e0e0e0;
}

.dialog-footer button {
  padding: 8px 20px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.btn-confirm {
  background: #667eea;
  color: white;
}

.btn-confirm:hover {
  background: #5a6fd8;
  transform: translateY(-1px);
}

.btn-cancel {
  background: #f5f5f5;
  color: #666;
}

.btn-cancel:hover {
  background: #e0e0e0;
}

.speech-bubble {
  position: absolute;
  background: white;
  border-radius: 20px;
  padding: 12px 18px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  margin-bottom: 15px;
  max-width: 240px;
  word-wrap: break-word;
  z-index: 10000;
  border: 1px solid #e0e0e0;
}

.speech-bubble::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 10px solid transparent;
  border-top-color: white;
}

.bubble-content {
  font-size: 14px;
  color: #333;
  line-height: 1.4;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -10px);
}

.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(-50%) translateY(10px);
  opacity: 0;
}

.bubble-enter-active,
.bubble-leave-active {
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}

.bubble-enter-from,
.bubble-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px) scale(0.8);
}
</style>