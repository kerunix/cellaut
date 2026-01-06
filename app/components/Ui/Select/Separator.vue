<script lang="ts" setup>
import type { SelectSeparatorProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { SelectSeparator } from 'reka-ui';

const props = defineProps<
  SelectSeparatorProps & {
    /** Custom class(es) to add to the parent */
    class?: HTMLAttributes['class'];
  }
>();
const forwarded = reactiveOmit(props, 'class');
const styles = tv({
  base: 'pointer-events-none -mx-1 my-1 h-px bg-border',
});
</script>

<template>
  <SelectSeparator
    data-slot="select-separator"
    :class="styles({ class: props.class })"
    v-bind="forwarded"
  />
</template>
