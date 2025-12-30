interface State {
  color: string
  default: number
  name: string
  transitions: {
    [key: string]: number
  }
}

type Automaton = State[]

export function useCanvasRenderer(
  boardHeight: number,
  boardWidth: number,
  canvasHeight: number,
  canvasWidth: number,
  currentBoard: Board,
  currentAutomaton: Automaton,
) {
  const canvas = useTemplateRef<HTMLCanvasElement>('canvas')

  let ctx: CanvasRenderingContext2D | null = null
  const cellWidth = canvasWidth / boardWidth
  const cellHeight = canvasHeight / boardHeight

  function initialize() {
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

  function handleBoardClick(event: PointerEvent, currentBrush: number) {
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
      rowData[col] = currentBrush
      render()
    }
  }

  return {
    canvas,
    initialize,
    render,
    handleBoardClick,
  }
}
