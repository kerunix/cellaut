<script lang="ts" setup>
import { AnimatePresence, motion } from 'motion-v';

interface Option {
  label: string;
  value: string | number;
}

const props = defineProps<{
  label?: string;
  hint?: string;
  modelValue?: string | number;
  name?: string;
  id?: string;
  rules?: any;
  validateOnMount?: boolean;
  required?: boolean;
  placeholder?: string;
  options?: Option[];
}>();

const variants = {
  initial: { opacity: 0, y: -2 },
  animate: { opacity: 1, y: 0 },
};

const inputId = props.id || useId();

const { errorMessage, value, handleBlur, setValue } = useField(() => props.name || inputId, props.rules, {
  initialValue: props.modelValue,
  label: props.label,
  validateOnMount: props.validateOnMount,
  syncVModel: true,
});

// Convert value to string for the select component
const stringValue = computed({
  get: () => value.value?.toString() ?? '',
  set: (newValue: string) => {
    // Try to convert back to number if the original was a number
    if (props.options) {
      const option = props.options.find(opt => opt.value.toString() === newValue);
      if (option) {
        setValue(option.value);
        return;
      }
    }
    setValue(newValue);
  },
});
</script>

<template>
  <div class="w-full">
    <UiLabel
      v-if="label"
      :for="inputId"
      class="mb-2"
      :class="[errorMessage && 'text-destructive']"
    >
      <span>{{ label }} <span
        v-if="required"
        class="text-destructive"
      >*</span></span>
    </UiLabel>
    <slot
      name="hint"
      :error-message="errorMessage"
      :value
    >
      <motion.p
        v-if="hint && !errorMessage"
        :variants
        initial="initial"
        exit="initial"
        animate="animate"
        :transition="{ type: 'keyframes' }"
        class="my-1.5 text-sm text-muted-foreground"
      >
        {{ hint }}
      </motion.p>
    </slot>
    <UiSelect
      v-model="stringValue"
      :name="name"
      @blur="handleBlur"
    >
      <UiSelectTrigger
        :id="inputId"
        :aria-invalid="!!errorMessage"
        :placeholder="placeholder || 'Select an option'"
        :class="[errorMessage && 'border-destructive ring-destructive/20']"
        v-bind="$attrs"
      />
      <UiSelectContent>
        <!-- Slot-based options (for custom markup) -->
        <slot>
          <!-- Default options rendering -->
          <UiSelectItem
            v-for="option in options"
            :key="option.value"
            :value="option.value.toString()"
            :text="option.label"
          />
        </slot>
      </UiSelectContent>
    </UiSelect>

    <AnimatePresence
      multiple
      as="div"
      mode="wait"
    >
      <slot
        name="errorMessage"
        :error-message="errorMessage"
        :value
      >
        <motion.p
          v-if="errorMessage"
          :variants
          initial="initial"
          exit="initial"
          animate="animate"
          :transition="{ type: 'keyframes' }"
          class="mt-1.5 text-sm text-destructive"
        >
          {{ errorMessage }}
        </motion.p>
      </slot>
    </AnimatePresence>
  </div>
</template>
