interface State {
  color: string;
  default: number;
  name: string;
  transitions: {
    [key: string]: number;
  };
}

type Automaton = State[];

export function useCanvasRenderer(
  boardSize: Ref<number>,
  canvasSize: number,
  currentBoard: Ref<Board>,
  currentAutomaton: Ref<Automaton>,
) {
  const canvas = useTemplateRef<HTMLCanvasElement>('canvas');
  const cellSize = ref(canvasSize / boardSize.value);
  const gridColor = ref('#FF5050');
  const showGrid = ref(false);

  let ctx: CanvasRenderingContext2D | null = null;

  watch(currentBoard, () => {
    cellSize.value = canvasSize / boardSize.value;
    render('watch current board');
  });

  watch([showGrid, gridColor], () => render('watch showGrid/gridColor'));

  function initialize() {
    if (!canvas.value) {
      throw createError({
        message: 'Could not find canvas',
        statusCode: 500,
      });
    }

    ctx = canvas.value.getContext('2d');

    if (!ctx) {
      throw createError({
        message: 'Could not initialize context',
        statusCode: 500,
      });
    }

    ctx.canvas.height = canvasSize;
    ctx.canvas.width = canvasSize;
  }

  function render() {
    if (!ctx) {
      throw createError({
        message: 'Could not initialize context',
        statusCode: 500,
      });
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (let row = 0; row < boardSize.value; row++) {
      for (let col = 0; col < boardSize.value; col++) {
        const rowData = currentBoard.value[row];
        if (rowData !== undefined) {
          const cellData = rowData[col];
          if (cellData !== undefined) {
            const x = col * cellSize.value;
            const y = row * cellSize.value;
            const color = currentAutomaton.value[cellData]?.color;
            if (color) {
              ctx.fillStyle = color;
              ctx.fillRect(x, y, cellSize.value, cellSize.value);
              if (showGrid.value) {
                ctx.strokeStyle = gridColor.value;
                ctx.strokeRect(x, y, cellSize.value, cellSize.value);
              }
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
      });
    }

    const { offsetX: x, offsetY: y } = event;
    const col = Math.floor(x / cellSize.value);
    const row = Math.floor(y / cellSize.value);

    const rowData = currentBoard.value[row];
    if (rowData) {
      rowData[col] = currentBrush;
      render();
    }
  }

  return {
    canvas,
    initialize,
    render,
    handleBoardClick,
    gridColor,
    showGrid,
  };
}
