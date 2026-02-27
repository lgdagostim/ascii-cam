<script setup lang="ts">
const videoRef = ref<HTMLVideoElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const boxRef = ref<HTMLDivElement | null>(null)
const asciiOutput = ref('')
const isStreaming = ref(false)
const errorMessage = ref('')
const asciiColor = ref('#10b981')
const zoomCols = ref(150)        // controlled by zoom slider
const videoAspect = ref(16 / 9) // fallback, updated after camera starts
const boxWidth = ref(900)        // measured via ResizeObserver, 900 as initial fallback
let animationId: number | null = null
let resizeObserver: ResizeObserver | null = null

const colorMode = useColorMode()
const asciiFilter = computed(() => colorMode.value === 'dark' ? 'none' : 'brightness(0.2)')

// ASCII chars from darkest to brightest
const ASCII_CHARS = '@#S%?*+;:,. '

// Monospace chars are ~2.1x taller than wide at our font-size/line-height settings.
// We compensate so the output matches the camera's real aspect ratio.
const CHAR_ASPECT = 0.45
const LINE_HEIGHT = 1.1
const LETTER_SPACING = 0.05 // in em, matches tracking-[0.05em]

const COLS = computed(() => zoomCols.value)
const ROWS = computed(() => Math.round(COLS.value / videoAspect.value * CHAR_ASPECT))

// Effective character width as a fraction of font-size:
//   charWidth  = CHAR_ASPECT × LINE_HEIGHT × fontSize
//   letterSpacing = LETTER_SPACING × fontSize
//   effectiveCharWidth = (CHAR_ASPECT × LINE_HEIGHT + LETTER_SPACING) × fontSize
const CHAR_WIDTH_RATIO = CHAR_ASPECT * LINE_HEIGHT + LETTER_SPACING // ≈ 0.545

// Compute font-size in px so that COLS chars exactly fill the container width
const fontSize = computed(() =>
  boxWidth.value / (COLS.value * CHAR_WIDTH_RATIO),
)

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

    await new Promise<void>((resolve) => {
      video.oncanplay = () => resolve()
    })

    await video.play()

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
  // Measure the camera box width and keep it updated on resize
  if (boxRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect
      if (rect) boxWidth.value = rect.width
    })
    resizeObserver.observe(boxRef.value)
  }
  startCamera()
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  if (animationId !== null) cancelAnimationFrame(animationId)
  if (videoRef.value?.srcObject) {
    const stream = videoRef.value.srcObject as MediaStream
    stream.getTracks().forEach(track => track.stop())
  }
})
</script>

<template>
  <div class="flex flex-col gap-2.5 w-full">
    <!-- Toolbar - above the camera -->
    <div v-if="isStreaming"
      class="flex items-center justify-between sm:justify-end flex-wrap gap-x-3 gap-y-2 px-3 py-1.5 bg-zinc-100 dark:bg-[#111] border border-zinc-200 dark:border-[#222] rounded-[10px] mb-1">
      <SizePicker v-model="zoomCols" />
      <div class="w-px h-4 bg-zinc-300 dark:bg-[#333]" />
      <ColorPicker v-model="asciiColor" />
    </div>

    <!-- Camera box — ref'd for width measurement -->
    <div ref="boxRef"
      class="border-2 border-dashed border-zinc-300 dark:border-[#333] rounded-2xl bg-zinc-50 dark:bg-[#0a0a0a] overflow-hidden transition-colors duration-300 relative"
      :class="isStreaming ? 'border-solid border-emerald-700 dark:border-[#1a3d2e] p-0' : 'min-h-100 flex justify-center items-center p-4'">
      <!-- Hidden elements used for capture only -->
      <video ref="videoRef" class="absolute invisible w-px h-px overflow-hidden pointer-events-none" autoplay
        playsinline muted />
      <canvas ref="canvasRef" class="absolute invisible w-px h-px overflow-hidden pointer-events-none" />

      <!-- ASCII output: font-size fills box width exactly -->
      <pre v-if="isStreaming"
        class="font-mono leading-[1.1] whitespace-pre m-0 tracking-[0.05em] select-none block w-full transition-[color,filter] duration-200"
        :style="{ color: asciiColor, filter: asciiFilter, fontSize: `${fontSize}px` }">{{ asciiOutput }}</pre>

      <!-- Loading state -->
      <div v-if="!isStreaming && !errorMessage" class="flex flex-col items-center gap-4">
        <div class="text-[4rem] opacity-50">📷</div>
        <p class="text-zinc-500 text-lg text-center m-0">Acessando câmera...</p>
      </div>

      <!-- Error state -->
      <div v-if="errorMessage" class="flex flex-col items-center gap-4">
        <div class="text-[4rem] opacity-50">⚠️</div>
        <p class="text-zinc-500 text-lg text-center m-0">{{ errorMessage }}</p>
        <button
          class="mt-2 px-5 py-2 bg-blue-700 hover:bg-blue-600 text-white border-none rounded-lg text-sm cursor-pointer transition-colors duration-200"
          @click="startCamera">
          Tentar novamente
        </button>
      </div>
    </div>
  </div>
</template>
