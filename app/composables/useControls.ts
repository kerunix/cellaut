export function useControls(renderNextBoard: () => void) {
  const speedSlider = ref<number[]>([600]);
  const interval = computed(() => speedSlider.value[0] || 600);
  const currentBrush = ref<number>(1);

  const { pause, resume, isActive: isAutoPlaying, reset } = useInterval(interval, {
    controls: true,
    immediate: false,
    callback: renderNextBoard,
  });

  function handleNextClick() {
    renderNextBoard();
  }

  function handleAutoPlay() {
    resume();
  }

  function handlePause() {
    pause();
  }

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
  };
}
