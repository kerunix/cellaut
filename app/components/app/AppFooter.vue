<script setup lang="ts"></script>

<template>
  <UiContainer
    as="footer"
    class="flex flex-col items-center justify-between gap-7 py-12 lg:flex-row"
  >
    <NuxtLink
      to="/"
      class="flex items-center gap-3"
    >
      <span class="text-xl font-semibold lg:text-lg">Cellaut</span>
    </NuxtLink>
    <ul class="flex flex-wrap gap-5">
      <li>
        <NuxtLink
          class="hover:text-primary"
          to="/tutorial"
        >
          Tutorial
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          class="hover:text-primary"
          to="/app"
        >
          App
        </NuxtLink>
      </li>
    </ul>

    <p class="text-muted-foreground">
      Created with ❤️ by <NuxtLink
        to="https://github.com/kerunix"
        target="_blank"
      >
        Kerunix
      </NuxtLink>
    </p>
  </UiContainer>
</template>
