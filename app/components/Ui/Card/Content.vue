<script lang="ts" setup>
import type { PrimitiveProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { Primitive } from 'reka-ui';

const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      /** Content to display in the card */
      content?: string;
      /** Custom class(es) to add to the element */
      class?: HTMLAttributes['class'];
    }
  >(),
  { as: 'div' },
);
const styles = tv({
  base: 'px-6',
});
</script>

<template>
  <Primitive
    data-slot="card-content"
    :as="as"
    :as-child="asChild"
    :class="styles({ class: props.class })"
  >
    <slot>
      {{ content }}
    </slot>
  </Primitive>
</template>
