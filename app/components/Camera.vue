<script setup lang="ts">
const videoRef = ref<HTMLVideoElement | null>(null)
const isStreaming = ref(false)
const errorMessage = ref('')

async function startCamera() {
  try {
    errorMessage.value = ''
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
    if (videoRef.value) {
      videoRef.value.srcObject = stream
      isStreaming.value = true
    }
  }
  catch (err: any) {
    if (err.name === 'NotAllowedError') {
      errorMessage.value = 'Permissão negada para acessar a câmera.'
    }
    else if (err.name === 'NotFoundError') {
      errorMessage.value = 'Nenhuma câmera encontrada no dispositivo.'
    }
    else {
      errorMessage.value = 'Não foi possível acessar a câmera.'
    }
  }
}

onMounted(() => {
  startCamera()
})

onUnmounted(() => {
  if (videoRef.value?.srcObject) {
    const stream = videoRef.value.srcObject as MediaStream
    stream.getTracks().forEach(track => track.stop())
  }
})
</script>

<template>
  <div class="camera-box" :class="{ streaming: isStreaming }">
    <video v-show="isStreaming" ref="videoRef" class="video-feed" autoplay playsinline muted />

    <div v-if="!isStreaming && !errorMessage" class="camera-idle">
      <div class="icon-camera">📷</div>
      <p>Acessando câmera...</p>
    </div>

    <div v-if="errorMessage" class="camera-error">
      <div class="icon-error">⚠️</div>
      <p>{{ errorMessage }}</p>
      <button class="retry-btn" @click="startCamera">
        Tentar novamente
      </button>
    </div>
  </div>
</template>

<style scoped>
.camera-box {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  border: 2px dashed #333;
  border-radius: 16px;
  background-color: #111;
  overflow: hidden;
  transition: border-color 0.3s ease;
  position: relative;
}

.camera-box.streaming {
  border-color: #10b981;
  border-style: solid;
}

.video-feed {
  width: 100%;
  height: 100%;
  min-height: 400px;
  object-fit: cover;
  border-radius: 14px;
  display: block;
}

.camera-idle,
.camera-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.icon-camera,
.icon-error {
  font-size: 4rem;
  opacity: 0.5;
}

.camera-idle p,
.camera-error p {
  color: #71717a;
  font-size: 1.1rem;
  text-align: center;
}

.retry-btn {
  margin-top: 0.5rem;
  padding: 0.5rem 1.25rem;
  background: #1d4ed8;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background 0.2s ease;
}

.retry-btn:hover {
  background: #2563eb;
}
</style>
