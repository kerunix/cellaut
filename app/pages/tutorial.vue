<script setup lang="ts">
useSeoMeta({
  title: 'Tutorial - Creating Your Own Automaton',
  description: 'Learn how to create custom cellular automata with neighbor patterns and rules',
});

const activeSection = ref('');

const sections = [
  { id: 'what-is', title: 'What is a Cellular Automaton?' },
  { id: 'config-overview', title: 'Configuration Overview' },
  { id: 'understanding-states', title: 'Understanding States' },
  { id: 'understanding-neighbors', title: 'Understanding Neighbors' },
  { id: 'pattern-system', title: 'The Pattern System' },
  { id: 'wildcards', title: 'Wildcards: The Shortcut' },
  { id: 'writing-rules', title: 'Writing Transition Rules' },
  { id: 'complete-example', title: 'Complete Example: Brian\'s Brain' },
  { id: 'pattern-matching', title: 'Pattern Matching Priority' },
  { id: 'design-tips', title: 'Design Tips' },
  { id: 'common-patterns', title: 'Common Patterns' },
  { id: 'troubleshooting', title: 'Troubleshooting' },
  { id: 'quick-start', title: 'Quick Start Checklist' },
];

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8">
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-2">
          Creating Your Own Automaton
        </h1>
        <p class="text-xl text-muted-foreground">
          A comprehensive guide to configuring cellular automata
        </p>
      </div>

      <div class="flex gap-8">
        <!-- Main Content -->
        <div class="flex-1 max-w-4xl prose prose-neutral dark:prose-invert">
          <section
            id="what-is"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              What is a Cellular Automaton?
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              A cellular automaton is a grid of cells where each cell can be in one of several <strong>states</strong>.
              Every generation, each cell looks at its neighbors and changes state according to <strong>rules</strong> you define.
            </p>
            <p class="text-lg text-muted-foreground mb-4">
              The most famous example is Conway's Game of Life, but you can create infinitely many variations by changing the rules!
            </p>
          </section>

          <section
            id="config-overview"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Configuration Overview
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              When you open the automaton settings, you'll configure:
            </p>
            <div class="space-y-4">
              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    1. Automaton Name
                  </h4>
                  <p class="text-muted-foreground">
                    Give your creation a unique name to identify it
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    2. States
                  </h4>
                  <p class="text-muted-foreground">
                    Define what different conditions cells can be in (like Dead, Alive, Dying, etc.)
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    3. Transitions
                  </h4>
                  <p class="text-muted-foreground">
                    Define rules for when cells change from one state to another based on their neighbors
                  </p>
                </UiCardContent>
              </UiCard>
            </div>
          </section>

          <section
            id="understanding-states"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Understanding States
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              States are the different conditions a cell can be in. You need at least 2 states, but you can add as many as you want.
            </p>

            <UiCard class="mb-6">
              <UiCardHeader>
                <UiCardTitle>State Configuration Fields</UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="space-y-4">
                <div>
                  <h4 class="font-semibold mb-2">
                    Name
                  </h4>
                  <p class="text-muted-foreground text-sm">
                    A descriptive name for this state (e.g., "Dead", "Alive", "Dying", "Growing", "Stable")
                  </p>
                </div>

                <div>
                  <h4 class="font-semibold mb-2">
                    Color
                  </h4>
                  <p class="text-muted-foreground text-sm">
                    The color this state will display on the board. Choose contrasting colors for better visibility.
                  </p>
                </div>

                <div>
                  <h4 class="font-semibold mb-2">
                    Default Transition
                  </h4>
                  <p class="text-muted-foreground text-sm mb-2">
                    <strong>This is crucial:</strong> What state does this cell become if none of the specific transition patterns match?
                  </p>
                  <p class="text-muted-foreground text-sm">
                    Think of it as the "otherwise" rule. For example, if an alive cell doesn't match any survival patterns, it might die by default.
                  </p>
                </div>

                <div>
                  <h4 class="font-semibold mb-2">
                    Transition Patterns
                  </h4>
                  <p class="text-muted-foreground text-sm">
                    The specific neighborhood configurations that cause this cell to change to a different state. This is where the magic happens!
                  </p>
                </div>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>State Indexing</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <p class="text-muted-foreground mb-3">
                  States are numbered starting from 0. The order matters because you'll reference these numbers in your transitions:
                </p>
                <ul class="list-disc list-inside space-y-1 text-sm text-muted-foreground pl-4">
                  <li>State 0 (first state you define)</li>
                  <li>State 1 (second state you define)</li>
                  <li>State 2 (third state you define)</li>
                  <li>And so on...</li>
                </ul>
              </UiCardContent>
            </UiCard>
          </section>

          <section
            id="understanding-neighbors"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Understanding Neighbors
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              Every cell has exactly 8 neighbors surrounding it (like a 3×3 grid with the cell in the center):
            </p>

            <UiCard class="mb-6">
              <UiCardContent class="pt-6">
                <div class="grid grid-cols-3 gap-2 max-w-xs mx-auto mb-4">
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    NW
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    N
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    NE
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    W
                  </div>
                  <div class="bg-primary/20 p-4 text-center rounded border-2 border-primary font-semibold">
                    Cell
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    E
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    SW
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    S
                  </div>
                  <div class="bg-muted p-4 text-center rounded border-2 border-muted-foreground/20">
                    SE
                  </div>
                </div>
                <p class="text-sm text-muted-foreground text-center">
                  The cell checks all 8 surrounding positions each generation
                </p>
              </UiCardContent>
            </UiCard>

            <p class="text-muted-foreground">
              The automaton counts how many of these 8 neighbors are in each state, then uses that information to decide what happens next.
            </p>
          </section>

          <section
            id="pattern-system"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              The Pattern System Explained
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              Patterns are the heart of your automaton. They tell cells when to change state based on their neighborhood.
            </p>

            <UiCard class="mb-6">
              <UiCardHeader>
                <UiCardTitle>Pattern Format</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <p class="text-muted-foreground mb-3">
                  A pattern is written as: <code class="bg-muted px-2 py-1 rounded text-sm font-mono">pattern:targetState</code>
                </p>
                <p class="text-muted-foreground mb-3">
                  Where <code class="bg-muted px-2 py-1 rounded text-sm font-mono">pattern</code> is a string of digits (one for each state) and <code class="bg-muted px-2 py-1 rounded text-sm font-mono">targetState</code> is the state number to transition to.
                </p>
                <div class="bg-muted/50 p-4 rounded-lg">
                  <p class="font-mono text-sm mb-2">
                    Example: <code class="bg-muted px-2 py-1 rounded">53:1</code>
                  </p>
                  <p class="text-sm text-muted-foreground">
                    If this cell has 5 neighbors in state 0 and 3 neighbors in state 1, it becomes state 1
                  </p>
                </div>
              </UiCardContent>
            </UiCard>

            <h3 class="text-2xl font-semibold mb-4">
              How Patterns are Constructed
            </h3>

            <UiCard class="mb-6">
              <UiCardHeader>
                <UiCardTitle>2-State Example (Dead=0, Alive=1)</UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="space-y-4">
                <div>
                  <p class="text-muted-foreground mb-2">
                    The pattern string has 2 positions (one for each state):
                  </p>
                  <ul class="list-disc list-inside space-y-2 text-sm text-muted-foreground pl-4">
                    <li><strong>Position 0:</strong> Count of neighbors in state 0 (Dead)</li>
                    <li><strong>Position 1:</strong> Count of neighbors in state 1 (Alive)</li>
                  </ul>
                </div>

                <div class="space-y-3">
                  <div class="bg-muted/50 p-3 rounded">
                    <code class="font-mono text-sm">53</code>
                    <p class="text-sm text-muted-foreground mt-1">
                      Position 0 = 5 (five dead neighbors), Position 1 = 3 (three alive neighbors)
                    </p>
                  </div>

                  <div class="bg-muted/50 p-3 rounded">
                    <code class="font-mono text-sm">80</code>
                    <p class="text-sm text-muted-foreground mt-1">
                      Position 0 = 8 (eight dead neighbors), Position 1 = 0 (zero alive neighbors)
                    </p>
                  </div>

                  <div class="bg-muted/50 p-3 rounded">
                    <code class="font-mono text-sm">62</code>
                    <p class="text-sm text-muted-foreground mt-1">
                      Position 0 = 6 (six dead neighbors), Position 1 = 2 (two alive neighbors)
                    </p>
                  </div>
                </div>

                <p class="text-sm text-muted-foreground italic">
                  Note: The two digits must add up to 8 (total number of neighbors)
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>3-State Example (Dead=0, Alive=1, Dying=2)</UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="space-y-4">
                <div>
                  <p class="text-muted-foreground mb-2">
                    The pattern string has 3 positions (one for each state):
                  </p>
                  <ul class="list-disc list-inside space-y-2 text-sm text-muted-foreground pl-4">
                    <li><strong>Position 0:</strong> Count of neighbors in state 0 (Dead)</li>
                    <li><strong>Position 1:</strong> Count of neighbors in state 1 (Alive)</li>
                    <li><strong>Position 2:</strong> Count of neighbors in state 2 (Dying)</li>
                  </ul>
                </div>

                <div class="space-y-3">
                  <div class="bg-muted/50 p-3 rounded">
                    <code class="font-mono text-sm">422</code>
                    <p class="text-sm text-muted-foreground mt-1">
                      4 dead neighbors, 2 alive neighbors, 2 dying neighbors
                    </p>
                  </div>

                  <div class="bg-muted/50 p-3 rounded">
                    <code class="font-mono text-sm">530</code>
                    <p class="text-sm text-muted-foreground mt-1">
                      5 dead neighbors, 3 alive neighbors, 0 dying neighbors
                    </p>
                  </div>

                  <div class="bg-muted/50 p-3 rounded">
                    <code class="font-mono text-sm">161</code>
                    <p class="text-sm text-muted-foreground mt-1">
                      1 dead neighbor, 6 alive neighbors, 1 dying neighbor
                    </p>
                  </div>
                </div>

                <p class="text-sm text-muted-foreground italic">
                  Note: The three digits must add up to 8
                </p>
              </UiCardContent>
            </UiCard>
          </section>

          <section
            id="wildcards"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Wildcards: The Shortcut
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              Sometimes you only care about the count of one specific state. Use <code class="bg-muted px-2 py-1 rounded text-sm font-mono">*</code> as a wildcard to mean "any number".
            </p>

            <UiCard class="mb-6">
              <UiCardHeader>
                <UiCardTitle>Wildcard Examples</UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="space-y-4">
                <div class="bg-muted/50 p-4 rounded">
                  <code class="font-mono text-sm mb-2 block">*3*</code>
                  <p class="text-sm text-muted-foreground mb-2">
                    Means: "I don't care about states 0 and 2, I only care that there are exactly 3 neighbors in state 1"
                  </p>
                  <p class="text-sm text-muted-foreground">
                    This matches: <code class="font-mono">530</code>, <code class="font-mono">431</code>, <code class="font-mono">332</code>, <code class="font-mono">233</code>, <code class="font-mono">134</code>, <code class="font-mono">035</code>
                  </p>
                </div>

                <div class="bg-muted/50 p-4 rounded">
                  <code class="font-mono text-sm mb-2 block">*2*</code>
                  <p class="text-sm text-muted-foreground mb-2">
                    Means: "exactly 2 neighbors in state 1, don't care about the rest"
                  </p>
                  <p class="text-sm text-muted-foreground">
                    This is especially useful in Brian's Brain where only alive neighbor count matters
                  </p>
                </div>

                <div class="bg-muted/50 p-4 rounded">
                  <code class="font-mono text-sm mb-2 block">2**</code>
                  <p class="text-sm text-muted-foreground mb-2">
                    Means: "exactly 2 neighbors in state 0, don't care about states 1 and 2"
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Wildcards work in any position!
                  </p>
                </div>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>When to Use Wildcards</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <ul class="list-disc list-inside space-y-2 text-sm text-muted-foreground pl-4">
                  <li>You have 3+ states but only care about counting one of them</li>
                  <li>You want to avoid listing many similar patterns</li>
                  <li>You're creating rules like "any cell with exactly N alive neighbors should..."</li>
                </ul>
              </UiCardContent>
            </UiCard>
          </section>

          <section
            id="writing-rules"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Writing Transition Rules
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              In the Transition Patterns field, write one pattern per line in the format <code class="bg-muted px-2 py-1 rounded text-sm font-mono">pattern:targetState</code>
            </p>

            <UiCard class="mb-6">
              <UiCardHeader>
                <UiCardTitle>Example: Conway's Game of Life</UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="space-y-6">
                <div>
                  <h4 class="font-semibold mb-3 flex items-center gap-2">
                    <span class="inline-block w-4 h-4 rounded-full bg-[#202020]" />
                    State 0: Dead
                  </h4>
                  <div class="pl-6 space-y-3 border-l-2 border-muted">
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Transition Patterns:
                      </p>
                      <div class="bg-muted/50 p-3 rounded font-mono text-sm">
                        53:1
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        If a dead cell has exactly 5 dead neighbors and 3 alive neighbors, it becomes alive (state 1)
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Default Transition:
                      </p>
                      <div class="bg-muted/50 p-3 rounded">
                        State 0 (stays dead)
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        If no patterns match, the cell stays dead
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 class="font-semibold mb-3 flex items-center gap-2">
                    <span class="inline-block w-4 h-4 rounded-full bg-[#FF5050]" />
                    State 1: Alive
                  </h4>
                  <div class="pl-6 space-y-3 border-l-2 border-muted">
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Transition Patterns:
                      </p>
                      <div class="bg-muted/50 p-3 rounded font-mono text-sm">
                        62:1<br>
                        53:1
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        An alive cell stays alive (state 1) if it has 2 or 3 alive neighbors
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Default Transition:
                      </p>
                      <div class="bg-muted/50 p-3 rounded">
                        State 0 (dies)
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        If it has 0, 1, 4, 5, 6, 7, or 8 alive neighbors, it dies (becomes state 0)
                      </p>
                    </div>
                  </div>
                </div>
              </UiCardContent>
            </UiCard>

            <p class="text-muted-foreground">
              This creates the classic Life behavior: birth with 3 neighbors, survival with 2-3 neighbors, death otherwise.
            </p>
          </section>

          <section
            id="complete-example"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Complete Example: Brian's Brain
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              Let's walk through a complete 3-state automaton configuration that creates colorful, pulsing patterns.
            </p>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>Brian's Brain Configuration</UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="space-y-6">
                <div>
                  <h4 class="font-semibold mb-3 flex items-center gap-2">
                    <span class="inline-block w-4 h-4 rounded-full bg-[#202020]" />
                    State 0: Dead
                  </h4>
                  <div class="pl-6 space-y-3 border-l-2 border-muted">
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Name: <code class="bg-muted px-2 py-1 rounded text-xs">Dead</code>
                      </p>
                      <p class="text-sm font-medium mb-1">
                        Color: <code class="bg-muted px-2 py-1 rounded text-xs">#202020</code>
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Transition Patterns:
                      </p>
                      <div class="bg-muted/50 p-3 rounded font-mono text-sm">
                        *2*:1
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        Dead cells with exactly 2 alive neighbors become alive
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Default Transition:
                      </p>
                      <div class="bg-muted/50 p-3 rounded">
                        State 0 (stays dead)
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 class="font-semibold mb-3 flex items-center gap-2">
                    <span class="inline-block w-4 h-4 rounded-full bg-[#00FF00]" />
                    State 1: Alive
                  </h4>
                  <div class="pl-6 space-y-3 border-l-2 border-muted">
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Name: <code class="bg-muted px-2 py-1 rounded text-xs">Alive</code>
                      </p>
                      <p class="text-sm font-medium mb-1">
                        Color: <code class="bg-muted px-2 py-1 rounded text-xs">#00FF00</code>
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Transition Patterns:
                      </p>
                      <div class="bg-muted/50 p-3 rounded italic text-sm text-muted-foreground">
                        (Leave empty)
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        No specific patterns needed
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Default Transition:
                      </p>
                      <div class="bg-muted/50 p-3 rounded">
                        State 2 (becomes dying)
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        Alive cells always become dying in the next generation, no exceptions
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 class="font-semibold mb-3 flex items-center gap-2">
                    <span class="inline-block w-4 h-4 rounded-full bg-[#0000FF]" />
                    State 2: Dying
                  </h4>
                  <div class="pl-6 space-y-3 border-l-2 border-muted">
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Name: <code class="bg-muted px-2 py-1 rounded text-xs">Dying</code>
                      </p>
                      <p class="text-sm font-medium mb-1">
                        Color: <code class="bg-muted px-2 py-1 rounded text-xs">#0000FF</code>
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Transition Patterns:
                      </p>
                      <div class="bg-muted/50 p-3 rounded italic text-sm text-muted-foreground">
                        (Leave empty)
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        No specific patterns needed
                      </p>
                    </div>
                    <div>
                      <p class="text-sm font-medium mb-1">
                        Default Transition:
                      </p>
                      <div class="bg-muted/50 p-3 rounded">
                        State 0 (becomes dead)
                      </div>
                      <p class="text-sm text-muted-foreground mt-2">
                        Dying cells always become dead in the next generation
                      </p>
                    </div>
                  </div>
                </div>

                <div class="bg-primary/10 p-4 rounded-lg">
                  <h5 class="font-semibold mb-2">
                    How This Creates Patterns:
                  </h5>
                  <ol class="list-decimal list-inside space-y-2 text-sm text-muted-foreground pl-4">
                    <li>Dead cells with 2 alive neighbors spring to life</li>
                    <li>Alive cells immediately start dying (creating a green flash)</li>
                    <li>Dying cells become dead (creating a blue trail)</li>
                    <li>The cycle repeats, creating wave-like patterns with colorful trails</li>
                  </ol>
                </div>
              </UiCardContent>
            </UiCard>
          </section>

          <section
            id="pattern-matching"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Pattern Matching Priority
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              Understanding how the automaton evaluates patterns is important when you have multiple rules.
            </p>

            <UiCard>
              <UiCardContent class="pt-6 space-y-4">
                <div>
                  <h4 class="font-semibold mb-2">
                    1. Exact Matches First
                  </h4>
                  <p class="text-sm text-muted-foreground">
                    The system first looks for exact pattern matches (like <code class="bg-muted px-1 rounded font-mono">53</code>)
                  </p>
                </div>

                <div>
                  <h4 class="font-semibold mb-2">
                    2. Then Wildcard Patterns
                  </h4>
                  <p class="text-sm text-muted-foreground">
                    If no exact match is found, it checks wildcard patterns (like <code class="bg-muted px-1 rounded font-mono">*3*</code>) in the order you wrote them
                  </p>
                </div>

                <div>
                  <h4 class="font-semibold mb-2">
                    3. Finally, the Default
                  </h4>
                  <p class="text-sm text-muted-foreground">
                    If nothing matches, the default transition is used
                  </p>
                </div>

                <div class="bg-muted/50 p-4 rounded-lg mt-4">
                  <p class="text-sm font-semibold mb-2">
                    Pro Tip:
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Order your patterns from most specific to least specific. Put exact patterns first, then wildcards with fewer wildcards, then wildcards with more wildcards.
                  </p>
                </div>
              </UiCardContent>
            </UiCard>
          </section>

          <section
            id="design-tips"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Design Tips
            </h2>

            <div class="space-y-4">
              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    1. Start Simple
                  </h4>
                  <p class="text-muted-foreground mb-3">
                    Begin with 2 states and a few simple rules. You can always add complexity later.
                  </p>
                  <div class="bg-muted/50 p-3 rounded text-sm">
                    <p class="font-semibold mb-1">
                      Example starter rules:
                    </p>
                    <ul class="list-disc list-inside space-y-1 text-muted-foreground pl-4">
                      <li>Dead cells with 3 alive neighbors become alive</li>
                      <li>Alive cells with 2-3 alive neighbors stay alive</li>
                      <li>Everything else dies</li>
                    </ul>
                  </div>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    2. Balance Birth and Death
                  </h4>
                  <p class="text-muted-foreground mb-3">
                    If birth is too easy, everything explodes. If death is too easy, everything dies immediately.
                  </p>
                  <div class="bg-muted/50 p-3 rounded text-sm space-y-2">
                    <div>
                      <p class="font-semibold text-destructive">
                        Too aggressive:
                      </p>
                      <p class="text-muted-foreground">
                        Birth with 1-6 neighbors → everything fills up instantly
                      </p>
                    </div>
                    <div>
                      <p class="font-semibold text-destructive">
                        Too restrictive:
                      </p>
                      <p class="text-muted-foreground">
                        Birth with exactly 8 neighbors → nothing ever happens
                      </p>
                    </div>
                    <div>
                      <p class="font-semibold text-green-600 dark:text-green-400">
                        Just right:
                      </p>
                      <p class="text-muted-foreground">
                        Birth with 2-4 neighbors → interesting patterns emerge
                      </p>
                    </div>
                  </div>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    3. Think About Survival
                  </h4>
                  <p class="text-muted-foreground mb-3">
                    The survival rules determine whether patterns are stable, oscillating, or chaotic.
                  </p>
                  <ul class="list-disc list-inside space-y-2 text-sm text-muted-foreground pl-4">
                    <li><strong>Narrow survival range (like 2-3):</strong> Creates dynamic, evolving patterns</li>
                    <li><strong>Wide survival range (like 1-6):</strong> Creates stable, frozen patterns</li>
                    <li><strong>No survival rules:</strong> Creates one-shot explosions that quickly die</li>
                  </ul>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    4. Use Colors Strategically
                  </h4>
                  <p class="text-muted-foreground mb-3">
                    Choose colors that help you understand what's happening:
                  </p>
                  <ul class="list-disc list-inside space-y-2 text-sm text-muted-foreground pl-4">
                    <li><strong>Dark colors</strong> for dead/inactive states</li>
                    <li><strong>Bright colors</strong> for active states</li>
                    <li><strong>Transitional colors</strong> for intermediate states</li>
                    <li><strong>Contrasting colors</strong> to see different states clearly</li>
                  </ul>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    5. Add States for History
                  </h4>
                  <p class="text-muted-foreground mb-3">
                    Extra states can show where cells have been, creating trails and patterns:
                  </p>
                  <div class="bg-muted/50 p-3 rounded text-sm space-y-2">
                    <div>
                      <p class="font-semibold">
                        2 states:
                      </p>
                      <p class="text-muted-foreground">
                        On/Off, present only
                      </p>
                    </div>
                    <div>
                      <p class="font-semibold">
                        3 states:
                      </p>
                      <p class="text-muted-foreground">
                        Born → Alive → Dying (shows one generation of history)
                      </p>
                    </div>
                    <div>
                      <p class="font-semibold">
                        4+ states:
                      </p>
                      <p class="text-muted-foreground">
                        Born → Young → Mature → Old → Dead (shows multiple generations)
                      </p>
                    </div>
                  </div>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    6. Use Wildcards for Simplicity
                  </h4>
                  <p class="text-muted-foreground">
                    If you have 3+ states but only care about one, wildcards save you from listing dozens of patterns.
                  </p>
                  <div class="bg-muted/50 p-3 rounded text-sm mt-3">
                    <p class="font-semibold mb-2">
                      Instead of:
                    </p>
                    <code class="block font-mono text-xs mb-1">530:1</code>
                    <code class="block font-mono text-xs mb-1">431:1</code>
                    <code class="block font-mono text-xs mb-1">332:1</code>
                    <code class="block font-mono text-xs mb-1">233:1</code>
                    <code class="block font-mono text-xs mb-1">134:1</code>
                    <code class="block font-mono text-xs mb-1">035:1</code>
                    <p class="font-semibold mt-3 mb-2">
                      Just write:
                    </p>
                    <code class="block font-mono text-xs">*3*:1</code>
                  </div>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2">
                    7. Test Incrementally
                  </h4>
                  <p class="text-muted-foreground">
                    After each change, run the simulation and observe:
                  </p>
                  <ul class="list-disc list-inside space-y-1 text-sm text-muted-foreground pl-4 mt-2">
                    <li>Does it stabilize or keep evolving?</li>
                    <li>Do patterns emerge or does it turn chaotic?</li>
                    <li>Do cells spread too fast or die too quickly?</li>
                    <li>Adjust one rule at a time based on what you see</li>
                  </ul>
                </UiCardContent>
              </UiCard>
            </div>
          </section>

          <section
            id="common-patterns"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Common Patterns to Experiment With
            </h2>
            <p class="text-lg text-muted-foreground mb-4">
              Here are some interesting patterns to try in your automatons:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Classic Life Birth
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">53:1</code>
                  <p class="text-sm text-muted-foreground">
                    Dead cells with 3 alive neighbors become alive. The foundation of Conway's Game of Life.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Classic Life Survival
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">62:1<br>53:1</code>
                  <p class="text-sm text-muted-foreground">
                    Alive cells stay alive with 2-3 alive neighbors. Creates stable patterns and oscillators.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    High Life
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">53:1<br>26:1</code>
                  <p class="text-sm text-muted-foreground">
                    Birth with 3 or 6 alive neighbors. Creates self-replicating patterns.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Brian's Brain Birth
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">*2*:1</code>
                  <p class="text-sm text-muted-foreground">
                    Birth with exactly 2 alive neighbors (ignoring other states). Creates wave patterns.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Seeds
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">62:1</code>
                  <p class="text-sm text-muted-foreground">
                    Birth with 2 neighbors, no survival rules. Creates explosive patterns that quickly die out.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Majority Rules
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">*5*:1<br>*6*:1<br>*7*:1<br>*8*:1</code>
                  <p class="text-sm text-muted-foreground">
                    Cells adopt the majority state. Creates blob-like, smoothing patterns.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Day and Night
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">53:1<br>26:1<br>17:1<br>44:1</code>
                  <p class="text-sm text-muted-foreground">
                    Birth with 3,6,7,8 alive neighbors. Symmetrical rules create interesting dynamics.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardHeader>
                  <UiCardTitle class="text-base">
                    Slow Growth
                  </UiCardTitle>
                </UiCardHeader>
                <UiCardContent>
                  <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">44:1</code>
                  <p class="text-sm text-muted-foreground">
                    Birth only with 4 alive neighbors. Creates sparse, slowly evolving patterns.
                  </p>
                </UiCardContent>
              </UiCard>
            </div>
          </section>

          <section
            id="troubleshooting"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Troubleshooting Common Issues
            </h2>

            <div class="space-y-4">
              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2 flex items-center gap-2">
                    <Icon
                      name="lucide:alert-circle"
                      class="size-5 text-destructive"
                    />
                    Everything Dies Immediately
                  </h4>
                  <p class="text-muted-foreground mb-2">
                    <strong>Problem:</strong> Your survival rules are too strict or your default transitions kill cells.
                  </p>
                  <p class="text-sm text-muted-foreground">
                    <strong>Solution:</strong> Add more survival patterns, or check that your defaults aren't forcing everything to state 0.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2 flex items-center gap-2">
                    <Icon
                      name="lucide:alert-circle"
                      class="size-5 text-destructive"
                    />
                    Everything Explodes and Fills the Screen
                  </h4>
                  <p class="text-muted-foreground mb-2">
                    <strong>Problem:</strong> Your birth rules are too lenient.
                  </p>
                  <p class="text-sm text-muted-foreground">
                    <strong>Solution:</strong> Require more specific neighbor counts for birth (like exactly 3 instead of 1-5).
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2 flex items-center gap-2">
                    <Icon
                      name="lucide:alert-circle"
                      class="size-5 text-destructive"
                    />
                    Nothing Changes After the First Generation
                  </h4>
                  <p class="text-muted-foreground mb-2">
                    <strong>Problem:</strong> Your rules create immediate stability.
                  </p>
                  <p class="text-sm text-muted-foreground">
                    <strong>Solution:</strong> Make survival conditions more specific, or add states that force cells through cycles.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2 flex items-center gap-2">
                    <Icon
                      name="lucide:alert-circle"
                      class="size-5 text-destructive"
                    />
                    Patterns Don't Match What I Expected
                  </h4>
                  <p class="text-muted-foreground mb-2">
                    <strong>Problem:</strong> Pattern format might be wrong, or you're confusing state indices.
                  </p>
                  <p class="text-sm text-muted-foreground">
                    <strong>Solution:</strong> Double-check that pattern positions match state indices (0, 1, 2, etc.), and verify the numbers add up to 8.
                  </p>
                </UiCardContent>
              </UiCard>

              <UiCard>
                <UiCardContent class="pt-6">
                  <h4 class="font-semibold mb-2 flex items-center gap-2">
                    <Icon
                      name="lucide:alert-circle"
                      class="size-5 text-destructive"
                    />
                    Wildcards Aren't Working
                  </h4>
                  <p class="text-muted-foreground mb-2">
                    <strong>Problem:</strong> Wildcard length doesn't match the number of states.
                  </p>
                  <p class="text-sm text-muted-foreground">
                    <strong>Solution:</strong> Make sure your wildcard pattern has the same length as the number of states. For 3 states, use <code class="bg-muted px-1 rounded font-mono">*2*</code>, not <code class="bg-muted px-1 rounded font-mono">*2</code>.
                  </p>
                </UiCardContent>
              </UiCard>
            </div>
          </section>

          <section
            id="quick-start"
            class="mb-12 scroll-mt-8"
          >
            <h2 class="text-3xl font-bold mb-4">
              Quick Start Checklist
            </h2>

            <UiCard>
              <UiCardContent class="pt-6">
                <ol class="space-y-3">
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      1
                    </span>
                    <span class="text-muted-foreground">
                      Give your automaton a descriptive name
                    </span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      2
                    </span>
                    <span class="text-muted-foreground">
                      Define at least 2 states with contrasting colors
                    </span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      3
                    </span>
                    <span class="text-muted-foreground">
                      Set default transitions for each state (what happens when no pattern matches)
                    </span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      4
                    </span>
                    <span class="text-muted-foreground">
                      Add birth patterns (when does a cell become active?)
                    </span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      5
                    </span>
                    <span class="text-muted-foreground">
                      Add survival patterns (when does an active cell stay active?)
                    </span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      6
                    </span>
                    <span class="text-muted-foreground">
                      Click "Generate Automaton" and watch it run!
                    </span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex-shrink-0">
                      7
                    </span>
                    <span class="text-muted-foreground">
                      Experiment and adjust based on what you observe
                    </span>
                  </li>
                </ol>
              </UiCardContent>
            </UiCard>
          </section>

          <section class="mb-12">
            <UiCard class="bg-gradient-to-br from-primary/10 to-primary/5">
              <UiCardContent class="pt-6 text-center">
                <h3 class="text-2xl font-bold mb-4">
                  Ready to Create?
                </h3>
                <p class="mb-6 text-muted-foreground max-w-2xl mx-auto">
                  Now you understand how patterns work, how states transition, and how to build your own rules.
                  Head back to the app and start experimenting! Remember: the best way to learn is by trying things and seeing what happens.
                </p>
                <div class="flex gap-4 justify-center flex-wrap">
                  <NuxtLink to="/app">
                    <UiButton
                      variant="default"
                      size="lg"
                    >
                      <Icon
                        name="lucide:play"
                        class="size-4 mr-2"
                      />
                      Start Creating
                    </UiButton>
                  </NuxtLink>
                  <NuxtLink to="/">
                    <UiButton
                      variant="outline"
                      size="lg"
                    >
                      <Icon
                        name="lucide:home"
                        class="size-4 mr-2"
                      />
                      Back to Home
                    </UiButton>
                  </NuxtLink>
                </div>
              </UiCardContent>
            </UiCard>
          </section>
        </div>

        <!-- Table of Contents Sidebar -->
        <aside class="hidden lg:block w-64 shrink-0">
          <div class="sticky top-8">
            <UiCard>
              <UiCardHeader>
                <UiCardTitle class="text-lg">
                  Table of Contents
                </UiCardTitle>
              </UiCardHeader>
              <UiCardContent class="p-0">
                <nav class="space-y-1">
                  <button
                    v-for="section in sections"
                    :key="section.id"
                    class="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                    :class="activeSection === section.id ? 'bg-muted font-medium' : 'text-muted-foreground'"
                    @click="scrollToSection(section.id)"
                  >
                    {{ section.title }}
                  </button>
                </nav>
              </UiCardContent>
            </UiCard>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>
