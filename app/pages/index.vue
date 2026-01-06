<script setup lang="ts">

</script>

<template>
  <section class="relative container py-20 md:py-32 mx-auto">
    <div class="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
      <div class="space-y-4">
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Cellaut
        </h1>
        <p class="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
          A cellular automaton engine. Edit the settings to generate
          rules for any cellular automaton, then paint on the canvas, and run the
          simulation.
        </p>
      </div>

      <div class="flex flex-col gap-4 sm:flex-row">
        <UiButton
          size="lg"
          to="/app"
        >
          Get Started
          <Icon
            name="lucide:arrow-right"
            class="ml-2 size-4"
          />
        </UiButton>
        <UiButton
          size="lg"
          variant="outline"
          to="/tutorial"
        >
          Read tutorial (recommanded)
        </UiButton>
      </div>
    </div>
  </section>
</template>
