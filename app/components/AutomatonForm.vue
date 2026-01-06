<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';

const emit = defineEmits<{
  submit: [automaton: any];
}>();

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number';
}

function parseString(value: unknown): string {
  return isString(value) ? value : '';
}

const states = ref([
  {
    id: 0,
    color: '#202020',
    name: 'Dead',
    default: 0,
    transitions: '53:1',
  },
  {
    id: 1,
    color: '#FF5050',
    name: 'Alive',
    default: 0,
    transitions: '62:1\n53:1',
  },
]);

let nextStateId = 2;

function createFormSchema() {
  const stateFields: Record<string, z.ZodTypeAny> = {};
  const stateCount = states.value.length;

  for (let i = 0; i < stateCount; i++) {
    stateFields[`state${i}Name`] = z.string().min(1, 'State name is required');
    stateFields[`state${i}Color`] = z.string().regex(/^#[0-9A-F]{6}$/i, 'Must be a valid hex color');
    stateFields[`state${i}Default`] = z.number().min(0).max(stateCount - 1);
    stateFields[`state${i}Transitions`] = z.string().optional();
  }

  return z.object({
    automatonName: z.string().min(1, 'Automaton name is required'),
    ...stateFields,
  });
}

const zodSchema = computed(() => createFormSchema());

type FormValues = Record<string, string | number | undefined>;

const schema = computed(() => toTypedSchema(zodSchema.value));

function getInitialValues(): FormValues {
  const values: FormValues = {
    automatonName: 'My Automaton',
  };

  states.value.forEach((state, idx) => {
    values[`state${idx}Name`] = state.name;
    values[`state${idx}Color`] = state.color;
    values[`state${idx}Default`] = state.default;
    values[`state${idx}Transitions`] = state.transitions;
  });

  return values;
}

const { handleSubmit, isSubmitting, setFieldValue, values } = useForm<FormValues>({
  validationSchema: schema,
  initialValues: getInitialValues(),
});

function addState() {
  const newState = {
    id: nextStateId++,
    name: `State ${states.value.length}`,
    color: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`,
    default: 0,
    transitions: '',
  };

  const idx = states.value.length;
  states.value.push(newState);

  nextTick(() => {
    setFieldValue(`state${idx}Name`, newState.name);
    setFieldValue(`state${idx}Color`, newState.color);
    setFieldValue(`state${idx}Default`, newState.default);
    setFieldValue(`state${idx}Transitions`, newState.transitions || '');
  });
}

function removeState(index: number) {
  if (states.value.length <= 2)
    return;

  states.value.splice(index, 1);

  nextTick(() => {
    const currentValues = { ...values };

    states.value.forEach((_, idx) => {
      const oldIdx = idx >= index ? idx + 1 : idx;

      setFieldValue(`state${idx}Name`, currentValues[`state${oldIdx}Name`]);
      setFieldValue(`state${idx}Color`, currentValues[`state${oldIdx}Color`]);

      const oldDefault = currentValues[`state${oldIdx}Default`];
      const defaultValue = isNumber(oldDefault) ? oldDefault : 0;
      setFieldValue(`state${idx}Default`, Math.min(defaultValue, states.value.length - 1));

      setFieldValue(`state${idx}Transitions`, currentValues[`state${oldIdx}Transitions`] || '');
    });
  });
}

const submit = handleSubmit((formValues) => {
  const automaton = states.value.map((_, idx) => {
    const transitions: Record<string, number> = {};
    const transitionsValue = formValues[`state${idx}Transitions`];
    const patternsText = parseString(transitionsValue);
    const lines = patternsText.split('\n').filter((line: string) => line.trim());

    for (const line of lines) {
      const [neighborKey, targetState] = line.split(':');
      if (neighborKey && targetState !== undefined) {
        transitions[neighborKey.trim()] = Number(targetState.trim());
      }
    }

    const nameValue = formValues[`state${idx}Name`];
    const colorValue = formValues[`state${idx}Color`];
    const defaultValue = formValues[`state${idx}Default`];

    return {
      name: isString(nameValue) ? nameValue : `State ${idx}`,
      color: isString(colorValue) ? colorValue : '#000000',
      default: isNumber(defaultValue) ? defaultValue : 0,
      transitions,
    };
  });

  emit('submit', automaton);
});

const stateOptions = computed(() =>
  states.value.map((_, idx) => ({
    label: `State ${idx}`,
    value: idx,
  })),
);
</script>

<template>
  <UiSheet>
    <UiSheetTrigger as-child>
      <UiButton variant="outline">
        Edit automaton settings
      </UiButton>
    </UiSheetTrigger>
    <UiSheetContent side="right">
      <UiSheetHeader>
        <UiSheetTitle>
          Settings
        </UiSheetTitle>
        <UiSheetDescription>
          Configure your own automaton (read the <NuxtLink
            class="underline"
            to="/tutorial"
          >
            tutorial
          </NuxtLink> to learn more)
        </UiSheetDescription>
      </UiSheetHeader>
      <form
        class="space-y-6 px-4 overflow-scroll"
        @submit="submit"
      >
        <fieldset
          :disabled="isSubmitting"
          class="space-y-6"
        >
          <UiVeeInput
            name="automatonName"
            label="Automaton Name"
            placeholder="My Cool Automaton"
            required
          />
          <div class="grid grid-cols-1 gap-4">
            <UiCard
              v-for="(state, index) in states"
              :key="state.id"
              class="relative"
            >
              <UiCardHeader>
                <div class="flex items-center justify-between">
                  <UiCardTitle>State {{ index }}</UiCardTitle>
                  <UiButton
                    v-if="states.length > 2"
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    class="text-destructive hover:text-destructive hover:bg-destructive/10"
                    @click="removeState(index)"
                  >
                    <Icon
                      name="lucide:x"
                      class="size-4"
                    />
                  </UiButton>
                </div>
              </UiCardHeader>

              <UiCardContent class="gap-4 grid grid-cols-12">
                <div class="col-span-6">
                  <UiVeeInput
                    :name="`state${index}Name`"
                    label="Name"
                    :placeholder="index === 0 ? 'Dead' : index === 1 ? 'Alive' : `State ${index}`"
                    required
                  />
                </div>
                <div class="col-span-4">
                  <UiVeeInput
                    :name="`state${index}Color`"
                    label="Color"
                    type="color"
                    required
                    class="p-0 w-9"
                  />
                </div>
                <div class="col-span-8">
                  <UiVeeSelect
                    :name="`state${index}Default`"
                    label="Default Transition"
                    hint="What state does this become if there is no transition to apply ?"
                    placeholder="Select a state"
                    :options="stateOptions"
                    required
                    class="w-62.5"
                  />
                </div>

                <div class="col-span-8">
                  <UiVeeTextarea
                    :name="`state${index}Transitions`"
                    label="Transition Patterns"
                    hint="One per line: pattern:nextState (e.g., '3:1'). Use * as wildcard."
                    placeholder="3:1&#10;23:1&#10;*2*:0"
                    :rows="4"
                  />
                </div>
              </UiCardContent>
            </UiCard>

            <button
              type="button"
              class="border-2 border-dashed border-muted-foreground/25 rounded-lg hover:border-muted-foreground/50 hover:bg-muted/50 transition-colors flex items-center justify-center min-h-50"
              @click="addState"
            >
              <div class="text-center">
                <Icon
                  name="lucide:plus"
                  class="size-8 mx-auto mb-2 text-muted-foreground"
                />
                <p class="text-sm font-medium text-muted-foreground">
                  Add State
                </p>
              </div>
            </button>
          </div>

          <UiSheetClose as-child>
            <UiButton
              type="submit"
              class="w-full"
              :disabled="isSubmitting"
              variant="outline"
            >
              <span v-if="!isSubmitting">Generate Automaton</span>
              <span v-else>Generating...</span>
            </UiButton>
          </UiSheetClose>
        </fieldset>
      </form>
    </UiSheetContent>
  </UiSheet>
</template>
