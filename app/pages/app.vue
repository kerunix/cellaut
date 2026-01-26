<script setup lang="ts">
const boardSize = ref(200);
const canvasSize = 1200;

interface State {
  color: string;
  default: number;
  name: string;
  transitions: {
    [key: string]: number;
  };
}

type Automaton = State[];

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
];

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
];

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
];

const currentAutomaton = ref<Automaton>(GoL);

const { currentBoard, renderNextBoard, cleanupBoard } = useBoardComputation(
  boardSize,
  currentAutomaton,
);

const { initialize, render, handleBoardClick, canvas, gridColor, showGrid }
  = useCanvasRenderer(boardSize, canvasSize, currentBoard, currentAutomaton);

const {
  speedSlider,
  currentBrush,
  isAutoPlaying,
  pause,
  reset,
  handleNextClick,
  handleAutoPlay,
  handlePause,
  counter,
} = useControls(() => {
  renderNextBoard();
  render();
});

onMounted(() => {
  initialize();
  render();
});

function onCleanupBoard() {
  cleanupBoard();
  pause();
  reset();
  render();
}

function onBoardClick(event: PointerEvent) {
  handleBoardClick(event, currentBrush.value);
}

function handleAutomatonSubmit(automaton: Automaton) {
  currentAutomaton.value = automaton;
}
</script>

<template>
  <div class="px-11 py-12 w-full flex flex-col gap-6">
    <h1 class="text-4xl text-foreground text-center py-8 font-semibold sr-only">
      Cellaut
    </h1>
    <div class="flex items-center justify-between">
      <p>Click on the canvas to paint cells, use the controls to change your brush, grid size or speed, then run the simulation !</p>
      <AutomatonForm @submit="handleAutomatonSubmit" />
    </div>
    <div class="w-full flex gap-3.5">
      <canvas
        ref="canvas"
        @click="onBoardClick"
      />
      <UiCard class="grow">
        <UiCardHeader>
          <UiCardTitle>Controls</UiCardTitle>
          <UiCardDescription>
            Control you automaton's configuration
          </UiCardDescription>
        </UiCardHeader>
        <UiCardContent class="grow">
          <div class="w-full flex flex-col gap-3">
            <div class="flex flex-col gap-8 grow">
              <fieldset>
                <UiLabel as-child>
                  <legend>Choose a state to paint cells</legend>
                </UiLabel>
                <UiRadioGroup
                  v-model="currentBrush"
                  class="flex gap-3.5 items-center mt-2"
                >
                  <div
                    v-for="(state, index) in currentAutomaton"
                    :key="state.name"
                    class="flex items-center gap-2"
                  >
                    <UiRadioGroupItem :value="index" />
                    <UiLabel>{{ state.name }}</UiLabel>
                  </div>
                </UiRadioGroup>
              </fieldset>
              <div class="space-y-4">
                <div class="flex items-center justify-between gap-2">
                  <UiLabel>Simulation interval (in milliseconds)</UiLabel>
                  <output class="text-sm font-medium tabular-nums">{{ speedSlider[0] }}</output>
                </div>
                <UiSlider
                  v-model="speedSlider"
                  :min="50"
                  :step="1"
                  :max="2000"
                  class="[&>:first-child>span]:opacity-70"
                  aria-label="Simulation interval (in milliseconds)"
                />
              </div>
              <div class="space-y-4">
                <UiLabel for="boardHeight">
                  Size (rows an columns) of the board
                </UiLabel>
                <UiNumberField
                  v-model="boardSize"
                  name="boardSize"
                  :min="50"
                  :step="1"
                  :max="2000"
                  :disabled="isAutoPlaying"
                />
              </div>
              <div class="flex items-center gap-2">
                <UiCheckbox
                  id="checkbox-terms"
                  v-model="showGrid"
                />
                <UiLabel for="checkbox-terms">
                  Show grid
                </UiLabel>
              </div>
              <div
                v-if="showGrid"
                class="space-y-4"
              >
                <UiLabel for="gridColor">
                  Grid Color
                </UiLabel>

                <UiInput
                  v-model="gridColor"
                  name="gridColor"
                  label="Grid color"
                  type="color"
                  required
                  class="p-0 w-9"
                />
              </div>
            </div>
          </div>
        </UiCardContent>
        <UiDivider class="py-2.5" />
        <UiCardFooter class="flex flex-col gap-2">
          <p>Running for {{ counter }} generations</p>
          <UiButton
            v-if="!isAutoPlaying"
            variant="outline"
            class="w-full"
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
            variant="outline"
            class="w-full"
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
            variant="outline"
            class="w-full"
            @click="handlePause"
          >
            <Icon
              class="size-4"
              name="lucide:pause"
            />
            Pause
          </UiButton>
          <UiButton
            variant="destructive"
            class="w-full"
            @click="onCleanupBoard"
          >
            <Icon
              class="size-4"
              name="lucide:trash"
            />
            Reset board
          </UiButton>
        </UiCardFooter>
      </UiCard>
    </div>
  </div>
</template>
