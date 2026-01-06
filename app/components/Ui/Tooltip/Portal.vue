<script lang="ts" setup>
import type { TooltipPortalProps } from 'reka-ui';
import { TooltipPortal } from 'reka-ui';

const props = defineProps<TooltipPortalProps>();
</script>

<template>
  <TooltipPortal
    data-slot="tooltip-portal"
    v-bind="props"
  >
    <slot />
  </TooltipPortal>
</template>
