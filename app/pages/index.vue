<script setup lang="ts">

</script>

<template>
  <div>
    <h1>Cellaut</h1>
    <p>A cellular automaton engine that allows you to program a cellular automaton an see it evolve on a grid.</p>
    <UiButton
      as-child
      variant="outline"
    >
      <NuxtLink to="/app">
        Start creating
      </NuxtLink>
    </UiButton>
    <UiButton
      as-child
      variant="ghost"
    >
      <NuxtLink to="/tutorial">
        Read tutorial (recommanded)
      </NuxtLink>
    </UiButton>
  </div>
</template>
