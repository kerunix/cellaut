<script setup lang="ts">
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')

const boardHeight = 90
const boardWidth = 90
const canvasHeight = 900
const canvasWidth = 900
const cellWidth = canvasWidth / boardWidth
const cellHeight = canvasHeight / boardHeight
const speedSlider = ref<number[]>([600])
const interval = computed(() => speedSlider.value[0] || 600)

const { pause, resume, isActive: isAutoPlaying, reset } = useInterval(interval, {
  controls: true,
  immediate: false,
  callback: renderNextBoard,
})
const currentBrush = ref<number>(0)

let ctx: CanvasRenderingContext2D | null

let currentBoard = createBoard(boardHeight, boardWidth)
let nextBoard = createBoard(boardHeight, boardWidth)

interface State {
  color: string
  default: number
  name: string
  transitions: {
    [key: string]: number
  }
}

type Automaton = State[]

const Seeds: Automaton = [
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

const BB: Automaton = [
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

onMounted(() => {
  if (!canvas.value) {
    throw createError({
      message: 'Could not find canvas',
      statusCode: 500,
    })
  }

  ctx = canvas.value.getContext('2d')

  if (!ctx) {
    throw createError({
      message: 'Could not initialize context',
      statusCode: 500,
    })
  }

  ctx.canvas.height = canvasHeight
  ctx.canvas.width = canvasWidth
  render()
})

function countNeighborStates(centerRow: number, centerCol: number): number[] {
  // Array to count how many neighbors are in each state (indexed by state value)
  const stateCount = Array.from({ length: currentAutomaton.length }, () => 0)

  // Check all 8 surrounding cells (3x3 grid minus the center)
  for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
    for (let colOffset = -1; colOffset <= 1; colOffset++) {
      // Skip the center cell (the cell we're counting neighbors for)
      if (rowOffset !== 0 || colOffset !== 0) {
        const neighborRow = centerRow + rowOffset
        const neighborCol = centerCol + colOffset

        // Check if neighbor is within board bounds
        if (neighborRow >= 0 && neighborRow < boardHeight) {
          if (neighborCol >= 0 && neighborCol < boardWidth) {
            const currentRow = currentBoard[neighborRow]
            if (currentRow !== undefined) {
              const neighborState = currentRow[neighborCol]
              if (neighborState !== undefined && stateCount[neighborState] !== undefined) {
                stateCount[neighborState]++
              }
            }
          }
        }
      }
    }
  }

  return stateCount
}

function computeNextBoard() {
  // Iterate through every cell on the board
  for (let row = 0; row < boardHeight; row++) {
    for (let col = 0; col < boardWidth; col++) {
      // Step 1: Get the current state of this cell
      const currentRow = currentBoard[row]
      if (currentRow === undefined) {
        continue
      }

      const currentCellState = currentRow[col]
      if (currentCellState === undefined) {
        continue
      }

      // Step 2: Count how many neighbors are in each state
      const neighborCounts = countNeighborStates(row, col)

      // Step 3: Encode the neighbor counts into a string key
      const neighborKey = neighborCounts.join('')

      // Step 4: Look up the state definition for the current cell
      const stateDefinition = currentAutomaton[currentCellState]
      if (stateDefinition === undefined) {
        continue
      }

      // Step 5: Find matching transition rule
      let nextState: number | undefined

      // First, try exact match (highest priority)
      if (stateDefinition.transitions[neighborKey] !== undefined) {
        nextState = stateDefinition.transitions[neighborKey]
      }
      else {
        // If no exact match, try wildcard patterns
        for (const [pattern, targetState] of Object.entries(stateDefinition.transitions)) {
          if (matchesPattern(neighborKey, pattern)) {
            nextState = targetState
            break
          }
        }
      }

      // Step 6: Apply the transition or use the default
      const nextRow = nextBoard[row]
      if (nextRow !== undefined) {
        if (nextState !== undefined) {
          // There's a specific rule for this configuration
          nextRow[col] = nextState
        }
        else {
          // No specific rule, use the default transition
          nextRow[col] = stateDefinition.default
        }
      }
    }
  }
}

// Helper function to match neighbor keys against patterns with wildcards
function matchesPattern(neighborKey: string, pattern: string): boolean {
  // If pattern has no wildcards, require exact match
  if (!pattern.includes('*')) {
    return neighborKey === pattern
  }

  // Both must be same length
  if (neighborKey.length !== pattern.length) {
    return false
  }

  // Check each position
  for (let i = 0; i < pattern.length; i++) {
    const patternChar = pattern[i]
    const keyChar = neighborKey[i]

    // '*' matches any digit
    if (patternChar === '*') {
      continue
    }

    // Otherwise must match exactly
    if (patternChar !== keyChar) {
      return false
    }
  }

  return true
}

function handleBoardClick(event: PointerEvent) {
  if (!ctx) {
    throw createError({
      message: 'Could not get context',
      statusCode: 500,
    })
  }

  const { offsetX: x, offsetY: y } = event
  const col = Math.floor(x / cellWidth)
  const row = Math.floor(y / cellHeight)

  const rowData = currentBoard[row]
  if (rowData) {
    rowData[col] = currentBrush.value
    render()
  }
}

function renderNextBoard() {
  computeNextBoard();
  [currentBoard, nextBoard] = [nextBoard, currentBoard]
  render()
}

function handleNextClick() {
  renderNextBoard()
}

function handleAutoPlay() {
  resume()
}

function handlePause() {
  pause()
}

function cleanupBoard() {
  currentBoard = createBoard(boardHeight, boardWidth)
  nextBoard = createBoard(boardHeight, boardWidth)
  pause()
  reset()
  render()
}

function render() {
  if (!ctx) {
    throw createError({
      message: 'Could not initialize context',
      statusCode: 500,
    })
  }
  for (let row = 0; row < boardHeight; row++) {
    for (let col = 0; col < boardWidth; col++) {
      const rowData = currentBoard[row]
      if (rowData !== undefined) {
        const cellData = rowData[col]
        if (cellData !== undefined) {
          const x = col * cellWidth
          const y = row * cellHeight
          const color = currentAutomaton[cellData]?.color
          if (color) {
            ctx.fillStyle = color
            ctx.fillRect(x, y, cellWidth, cellHeight)
          }
        }
      }
    }
  }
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
        @click="handleBoardClick"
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
        <div class="flex flex-col gap-10 border-t">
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
          @click="cleanupBoard"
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
