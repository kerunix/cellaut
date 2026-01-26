export function useControls(renderNextBoard: () => void) {
  const speedSlider = ref<number[]>([600]);
  const interval = computed(() => speedSlider.value[0] || 600);
  const currentBrush = ref<number>(1);

  const { pause, resume, isActive: isAutoPlaying, reset, counter: innerCounter } = useInterval(interval, {
    controls: true,
    immediate: false,
    callback: renderNextBoard,
  });

  function handleNextClick() {
    renderNextBoard();
    resume();
    pause();
  }

  function handleAutoPlay() {
    resume();
  }

  function handlePause() {
    pause();
  }

  const counter = computed({
    get: () => innerCounter,
    set: () => innerCounter.value = innerCounter.value++,
  });

  return {
    speedSlider,
    interval,
    currentBrush,
    pause,
    resume,
    isAutoPlaying,
    reset,
    handleNextClick,
    handleAutoPlay,
    handlePause,
    counter,
  };
}
