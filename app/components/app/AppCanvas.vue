<script setup lang="ts">
const boardHeight = 90
const boardWidth = 90
const canvasHeight = 900
const canvasWidth = 900

interface State {
  color: string
  default: number
  name: string
  transitions: {
    [key: string]: number
  }
}

type Automaton = State[]

const _Seeds: Automaton = [
  {
    transitions: {
      62: 1,
    },
    default: 0,
    color: '#202020',
    name: 'Dead',
  },
  {
    transitions: {},
    default: 0,
    color: '#FF5050',
    name: 'Alive',
  },
]

const GoL: Automaton = [
  {
    transitions: {
      53: 1,
    },
    default: 0,
    color: '#202020',
    name: 'Dead',
  },
  {
    transitions: {
      62: 1,
      53: 1,
    },
    default: 0,
    color: '#FF5050',
    name: 'Alive',
  },
]

const _BB: Automaton = [
  // 0 - Dead
  {
    transitions: {
      '*2*': 1,
    },
    default: 0,
    color: '#202020',
    name: 'Dead',
  },
  // 1 - Alive
  {
    transitions: {},
    default: 2,
    color: '#FF5050',
    name: 'Alive',
  },
  // 2 - Dying
  {
    transitions: {},
    default: 0,
    color: '#50FF50',
    name: 'Dying',
  },
]

const currentAutomaton = GoL

const { currentBoard, renderNextBoard, cleanupBoard } = useBoardComputation(
  boardHeight,
  boardWidth,
  currentAutomaton,
)

const { initialize, render, handleBoardClick, canvas } = useCanvasRenderer(
  boardHeight,
  boardWidth,
  canvasHeight,
  canvasWidth,
  currentBoard,
  currentAutomaton,
)

const {
  speedSlider,
  currentBrush,
  isAutoPlaying,
  pause,
  reset,
  handleNextClick,
  handleAutoPlay,
  handlePause,
} = useControls(() => {
  renderNextBoard()
  render()
})

onMounted(() => {
  initialize()
  render()
})

function onCleanupBoard() {
  cleanupBoard()
  pause()
  reset()
  render()
}

function onBoardClick(event: PointerEvent) {
  handleBoardClick(event, currentBrush.value)
}
</script>

<template>
  <div class="px-11 w-full">
    <h1 class="text-4xl text-foreground text-center py-8">
      Cellaut
    </h1>
    <div class="w-full flex gap-3.5">
      <canvas
        ref="canvas"
        @click="onBoardClick"
      />
      <div class="w-full flex flex-col gap-3">
        <UiButton
          v-if="!isAutoPlaying"
          variant="secondary"
          @click="handleNextClick"
        >
          <Icon
            class="size-4"
            name="lucide:step-forward"
          />
          Next Generation
        </UiButton>
        <UiButton
          v-if="!isAutoPlaying"
          variant="secondary"
          @click="handleAutoPlay"
        >
          <Icon
            class="size-4"
            name="lucide:play"
          />
          Autoplay
        </UiButton>
        <UiButton
          v-if="isAutoPlaying"
          variant="secondary"
          @click="handlePause"
        >
          <Icon
            class="size-4"
            name="lucide:pause"
          />
          Pause
        </UiButton>
        <div class="flex flex-col gap-10 border-t grow">
          <h2 class="mt-3 text-2xl text-foreground -mb-5">
            Controls
          </h2>
          <fieldset>
            <UiLabel as-child>
              <legend>
                Choose a brush
              </legend>
            </UiLabel>
            <UiRadioGroup v-model="currentBrush" class="flex gap-3.5 items-center mt-2">
              <div v-for="(state, index) in currentAutomaton" :key="state.name" class="flex items-center gap-2">
                <UiRadioGroupItem :value="index" />
                <UiLabel>{{ state.name }}</UiLabel>
              </div>
            </UiRadioGroup>
          </fieldset>
          <div class="space-y-4">
            <UiLabel>Simulation interval (in milliseconds)</UiLabel>
            <UiSlider
              v-model="speedSlider"
              :min="50"
              :step="1"
              :max="2000"
              class="**:[data-slot=slider-thumb]:bg-primary [&>:first-child>span]:opacity-70"
              aria-label="Slider with solid thumb"
            />
          </div>
        </div>
        <UiButton
          variant="destructive"
          @click="onCleanupBoard"
        >
          <Icon
            class="size-4"
            name="lucide:trash"
          />
          Reset board
        </UiButton>
      </div>
    </div>
  </div>
</template>
