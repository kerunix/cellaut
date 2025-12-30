<script setup lang="ts">
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')

const boardHeight = 90
const boardWidth = 90
const canvasHeight = 900
const canvasWidth = 900
const cellWidth = canvasWidth / boardWidth
const cellHeight = canvasHeight / boardHeight
const colors = [
  '#171717',
  'red',
]
const { pause, resume, isActive: isAutoPlaying } = useInterval(600, {
  controls: true,
  immediate: false,
  callback: renderNextBoard,
})

let ctx: CanvasRenderingContext2D | null

let currentBoard = createBoard(boardHeight, boardWidth)
let nextBoard = createBoard(boardHeight, boardWidth)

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
  render(currentBoard)
})

function countNeighborStates(centerRow: number, centerCol: number): number[] {
  // Array to count how many neighbors are in each state (indexed by state value)
  const stateCount = Array.from({ length: colors.length }, () => 0)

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

function computeNextBoardGoL() {
  const DEAD = 0
  const ALIVE = 1
  for (let row = 0; row < boardHeight; row++) {
    for (let col = 0; col < boardWidth; col++) {
      const neighborCounts = countNeighborStates(row, col)
      const currentRow = currentBoard[row]
      const nextRow = nextBoard[row]
      if (currentRow !== undefined && nextRow !== undefined) {
        switch (currentRow[col]) {
          case DEAD:
            if (neighborCounts[ALIVE] === 3) {
              nextRow[col] = ALIVE
            }
            else {
              nextRow[col] = DEAD
            }
            break
          case ALIVE:
            if (neighborCounts[ALIVE] === 2 || neighborCounts[ALIVE] === 3) {
              nextRow[col] = ALIVE
            }
            else {
              nextRow[col] = DEAD
            }
            break
        }
      }
    }
  }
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
    rowData[col] = 1
    render(currentBoard)
  }
}

function renderNextBoard() {
  computeNextBoardGoL();
  [currentBoard, nextBoard] = [nextBoard, currentBoard]
  render(currentBoard)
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

function render(board: Board) {
  if (!ctx) {
    throw createError({
      message: 'Could not initialize context',
      statusCode: 500,
    })
  }
  for (let row = 0; row < boardHeight; row++) {
    for (let col = 0; col < boardWidth; col++) {
      const rowData = board[row]
      if (rowData !== undefined) {
        const cellData = rowData[col]
        if (cellData !== undefined) {
          const x = col * cellWidth
          const y = row * cellHeight
          const color = colors[cellData]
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
      </div>
    </div>
  </div>
</template>
