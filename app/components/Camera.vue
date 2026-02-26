<script setup lang="ts">
const videoRef = ref<HTMLVideoElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const asciiOutput = ref('')
const isStreaming = ref(false)
const errorMessage = ref('')
let animationId: number | null = null

// ASCII chars from darkest to brightest
const ASCII_CHARS = '@#S%?*+;:,. '

const COLS = 100  // horizontal resolution
const ROWS = 50   // vertical resolution

function pixelToAscii(r: number, g: number, b: number): string {
  const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  const index = Math.floor(brightness * (ASCII_CHARS.length - 1))
  return ASCII_CHARS[index] ?? ' '
}

function renderFrame() {
  const video = videoRef.value
  const canvas = canvasRef.value
  if (!video || !canvas || video.readyState < 2) {
    animationId = requestAnimationFrame(renderFrame)
    return
  }

  const ctx = canvas.getContext('2d')!
  canvas.width = COLS
  canvas.height = ROWS

  // Mirror horizontally (selfie-cam feel)
  ctx.save()
  ctx.translate(COLS, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(video, 0, 0, COLS, ROWS)
  ctx.restore()

  const imageData = ctx.getImageData(0, 0, COLS, ROWS).data
  let result = ''
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const idx = (y * COLS + x) * 4
      result += pixelToAscii(imageData[idx]!, imageData[idx + 1]!, imageData[idx + 2]!)
    }
    result += '\n'
  }
  asciiOutput.value = result
  animationId = requestAnimationFrame(renderFrame)
}

async function startCamera() {
  try {
    errorMessage.value = ''
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
    const video = videoRef.value
    if (!video) return

    video.srcObject = stream

    // Wait until browser can actually render frames before we start reading pixels
    await new Promise<void>((resolve) => {
      video.oncanplay = () => resolve()
    })

    await video.play()
    isStreaming.value = true
    renderFrame()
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
  if (animationId !== null) cancelAnimationFrame(animationId)
  if (videoRef.value?.srcObject) {
    const stream = videoRef.value.srcObject as MediaStream
    stream.getTracks().forEach(track => track.stop())
  }
})
</script>

<template>
  <div class="camera-box" :class="{ streaming: isStreaming }">
    <!-- Hidden elements used for capture only -->
    <video ref="videoRef" class="hidden-video" autoplay playsinline muted />
    <canvas ref="canvasRef" class="hidden-canvas" />

    <!-- ASCII output -->
    <pre v-if="isStreaming" class="ascii-display">{{ asciiOutput }}</pre>

    <!-- Loading state -->
    <div v-if="!isStreaming && !errorMessage" class="camera-idle">
      <div class="icon-camera">📷</div>
      <p>Acessando câmera...</p>
    </div>

    <!-- Error state -->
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
  background-color: #0a0a0a;
  overflow: hidden;
  transition: border-color 0.3s ease;
  position: relative;
  padding: 1rem;
}

.camera-box.streaming {
  border-color: #10b981;
  border-style: solid;
}

/* Keep video/canvas in layout but invisible so the browser still renders frames */
.hidden-video,
.hidden-canvas {
  position: absolute;
  visibility: hidden;
  width: 1px;
  height: 1px;
  overflow: hidden;
  pointer-events: none;
}

.ascii-display {
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.45rem;
  line-height: 1.1;
  color: #10b981;
  white-space: pre;
  margin: 0;
  letter-spacing: 0.05em;
  user-select: none;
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
