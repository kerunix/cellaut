interface State {
  color: string
  default: number
  name: string
  transitions: {
    [key: string]: number
  }
}

type Automaton = State[]

export function useBoardComputation(
  boardHeight: number,
  boardWidth: number,
  currentAutomaton: Automaton,
) {
  let currentBoard = createBoard(boardHeight, boardWidth)
  let nextBoard = createBoard(boardHeight, boardWidth)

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

  function renderNextBoard() {
    computeNextBoard();
    [currentBoard, nextBoard] = [nextBoard, currentBoard]
  }

  function cleanupBoard() {
    const newCurrentBoard = createBoard(boardHeight, boardWidth)
    const newNextBoard = createBoard(boardHeight, boardWidth)

    // Clear existing arrays
    currentBoard.length = 0
    nextBoard.length = 0

    // Fill with new data
    currentBoard.push(...newCurrentBoard)
    nextBoard.push(...newNextBoard)
  }

  return {
    currentBoard,
    nextBoard,
    renderNextBoard,
    cleanupBoard,
  }
}
