<script setupt lang="ts">
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <div class="grow">
      <slot />
    </div>
    <AppFooter />
  </div>
</template>
