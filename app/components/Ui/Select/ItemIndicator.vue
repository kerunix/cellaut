<script lang="ts" setup>
import type { SelectItemIndicatorProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { SelectItemIndicator } from 'reka-ui';

const props = defineProps<
  SelectItemIndicatorProps & {
    /** Icon to render */
    icon?: string;
    /** Custom class(es) to add to the parent */
    class?: HTMLAttributes['class'];
  }
>();
const forwarded = reactiveOmit(props, 'class', 'icon');
const styles = tv({
  base: 'size-4',
});
</script>

<template>
  <SelectItemIndicator
    data-slot="select-item-indicator"
    v-bind="forwarded"
    class="flex items-center justify-center"
  >
    <slot>
      <Icon
        :class="styles({ class: props.class })"
        :name="icon || 'lucide:check'"
      />
    </slot>
  </SelectItemIndicator>
</template>
