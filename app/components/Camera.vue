<script setup lang="ts">
import type { AsciiSize } from './SizePicker.vue'

const videoRef = ref<HTMLVideoElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const asciiOutput = ref('')
const isStreaming = ref(false)
const errorMessage = ref('')
const asciiColor = ref('#10b981')
const asciiSize = ref<AsciiSize>({ label: 'M', cols: 150 })
const videoAspect = ref(16 / 9) // fallback, updated after camera starts
let animationId: number | null = null

// ASCII chars from darkest to brightest
const ASCII_CHARS = '@#S%?*+;:,. '

// Monospace chars are ~2.1x taller than wide at our font-size/line-height settings.
// We compensate so the output matches the camera's real aspect ratio.
const CHAR_ASPECT = 0.45
const COLS = computed(() => asciiSize.value.cols)
const ROWS = computed(() => Math.round(COLS.value / videoAspect.value * CHAR_ASPECT))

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

  const cols = COLS.value
  const rows = ROWS.value

  const ctx = canvas.getContext('2d')!
  canvas.width = cols
  canvas.height = rows

  // Mirror horizontally (selfie-cam feel)
  ctx.save()
  ctx.translate(cols, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(video, 0, 0, cols, rows)
  ctx.restore()

  const imageData = ctx.getImageData(0, 0, cols, rows).data
  let result = ''
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = (y * cols + x) * 4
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

    // Capture real camera aspect ratio for proper ASCII proportions
    videoAspect.value = video.videoWidth / video.videoHeight || 16 / 9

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
  <div class="camera-wrapper">
    <!-- Toolbar - above the camera -->
    <div v-if="isStreaming" class="toolbar">
      <SizePicker v-model="asciiSize" />
      <div class="toolbar-divider" />
      <ColorPicker v-model="asciiColor" />
    </div>

    <div class="camera-box" :class="{ streaming: isStreaming }">
      <!-- Hidden elements used for capture only -->
      <video ref="videoRef" class="hidden-video" autoplay playsinline muted />
      <canvas ref="canvasRef" class="hidden-canvas" />

      <!-- ASCII output -->
      <pre v-if="isStreaming" class="ascii-display" :style="{ color: asciiColor }">{{ asciiOutput }}</pre>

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
  </div>
</template>

<style scoped>
.camera-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 0.4rem 0.75rem;
  background: #111;
  border: 1px solid #222;
  border-radius: 10px;
  margin-bottom: 0.4rem;
}

.toolbar-divider {
  width: 1px;
  height: 1rem;
  background: #333;
}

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
  border-color: #1a3d2e;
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
  white-space: pre;
  margin: 0;
  letter-spacing: 0.05em;
  user-select: none;
  transition: color 0.2s ease;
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
