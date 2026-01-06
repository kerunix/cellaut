<script setup lang="ts">
useSeoMeta({
  title: 'Tutorial - Creating Your Own Automaton',
  description: 'Learn how to create custom cellular automata with neighbor patterns and rules',
});
</script>

<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-2">
          Creating Your Own Automaton
        </h1>
      </div>

      <div class="prose prose-neutral dark:prose-invert max-w-none">
        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            Understanding Neighbor Patterns
          </h2>
          <p class="text-lg text-muted-foreground mb-4">
            Every cell has 8 neighbors (think of a tic-tac-toe grid where the center is your cell). The automaton counts how many neighbors are in each state, then uses this count to decide what happens next.
          </p>
        </section>

        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            How Patterns Work
          </h2>
          <p class="text-lg text-muted-foreground mb-4">
            A pattern is just a string of numbers where each position represents a state, and the number is how many neighbors are in that state.
          </p>

          <UiCard class="mb-6">
            <UiCardHeader>
              <UiCardTitle>For a 2-state automaton (Dead=0, Alive=1):</UiCardTitle>
            </UiCardHeader>
            <UiCardContent class="space-y-2">
              <div class="flex items-start gap-3">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"53"</code>
                <span class="text-muted-foreground">means: 5 neighbors are Dead, 3 neighbors are Alive</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"80"</code>
                <span class="text-muted-foreground">means: 8 neighbors are Dead, 0 neighbors are Alive</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"62"</code>
                <span class="text-muted-foreground">means: 6 neighbors are Dead, 2 neighbors are Alive</span>
              </div>
            </UiCardContent>
          </UiCard>

          <p class="text-muted-foreground mb-4">
            Since there are always 8 neighbors total, these numbers must add up to 8.
          </p>

          <UiCard>
            <UiCardHeader>
              <UiCardTitle>For a 3-state automaton (Dead=0, Alive=1, Dying=2):</UiCardTitle>
            </UiCardHeader>
            <UiCardContent class="space-y-2">
              <div class="flex items-start gap-3">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"422"</code>
                <span class="text-muted-foreground">means: 4 Dead, 2 Alive, 2 Dying</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"530"</code>
                <span class="text-muted-foreground">means: 5 Dead, 3 Alive, 0 Dying</span>
              </div>
            </UiCardContent>
          </UiCard>

          <p class="text-muted-foreground mt-4">
            The position in the pattern corresponds to the state index: first digit is state 0, second is state 1, third is state 2, etc.
          </p>
        </section>

        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            Wildcards
          </h2>
          <p class="text-lg text-muted-foreground mb-4">
            Sometimes you don't care about all states, just one specific count. Use <code class="bg-muted px-2 py-1 rounded text-sm font-mono">*</code> to mean "any number":
          </p>

          <div class="space-y-3 mb-4">
            <div class="flex items-start gap-3">
              <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"*3*"</code>
              <span class="text-muted-foreground">means: exactly 3 neighbors in state 1, don't care about the rest</span>
            </div>
            <div class="flex items-start gap-3">
              <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"*2*"</code>
              <span class="text-muted-foreground">means: exactly 2 neighbors in state 1, don't care about states 0 and 2</span>
            </div>
          </div>

          <p class="text-muted-foreground">
            This is useful when you have multiple states but only care about counting one of them.
          </p>
        </section>

        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            Building Rules
          </h2>
          <p class="text-lg text-muted-foreground mb-4">
            For each state, you create a list of patterns and what they lead to.
          </p>

          <UiCard class="mb-6">
            <UiCardHeader>
              <UiCardTitle>Example - Conway's Game of Life</UiCardTitle>
            </UiCardHeader>
            <UiCardContent class="space-y-6">
              <div>
                <h4 class="font-semibold mb-2">
                  Dead cells (state 0):
                </h4>
                <div class="space-y-2 pl-4 border-l-2 border-muted">
                  <div>
                    <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"53"</code>
                    <span class="text-muted-foreground"> → becomes state 1 (Alive)</span>
                  </div>
                  <p class="text-sm text-muted-foreground italic">
                    "if a dead cell has exactly 3 alive neighbors, it comes to life"
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Default: stays 0 (Dead)
                  </p>
                </div>
              </div>

              <div>
                <h4 class="font-semibold mb-2">
                  Alive cells (state 1):
                </h4>
                <div class="space-y-2 pl-4 border-l-2 border-muted">
                  <div>
                    <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"62"</code>
                    <span class="text-muted-foreground"> → becomes state 1 (stays Alive)</span>
                  </div>
                  <div>
                    <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"53"</code>
                    <span class="text-muted-foreground"> → becomes state 1 (stays Alive)</span>
                  </div>
                  <p class="text-sm text-muted-foreground italic">
                    "alive cells with 2 or 3 alive neighbors survive"
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Default: becomes 0 (dies)
                  </p>
                </div>
              </div>
            </UiCardContent>
          </UiCard>

          <p class="text-muted-foreground mb-4">
            The default is what happens when no pattern matches. It's the fallback rule.
          </p>
        </section>

        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            A More Complex Example - Brian's Brain
          </h2>

          <UiCard>
            <UiCardContent class="space-y-6 pt-6">
              <div>
                <h4 class="font-semibold mb-2">
                  Dead cells (state 0):
                </h4>
                <div class="space-y-2 pl-4 border-l-2 border-muted">
                  <div>
                    <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"*2*"</code>
                    <span class="text-muted-foreground"> → becomes state 1 (Alive)</span>
                  </div>
                  <p class="text-sm text-muted-foreground italic">
                    "dead cells with exactly 2 alive neighbors become alive"
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Default: stays 0 (Dead)
                  </p>
                </div>
              </div>

              <div>
                <h4 class="font-semibold mb-2">
                  Alive cells (state 1):
                </h4>
                <div class="space-y-2 pl-4 border-l-2 border-muted">
                  <p class="text-sm text-muted-foreground">
                    No patterns needed
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Default: becomes 2 (Dying)
                  </p>
                  <p class="text-sm text-muted-foreground italic">
                    "alive cells always become dying, no exceptions"
                  </p>
                </div>
              </div>

              <div>
                <h4 class="font-semibold mb-2">
                  Dying cells (state 2):
                </h4>
                <div class="space-y-2 pl-4 border-l-2 border-muted">
                  <p class="text-sm text-muted-foreground">
                    No patterns needed
                  </p>
                  <p class="text-sm text-muted-foreground">
                    Default: becomes 0 (Dead)
                  </p>
                  <p class="text-sm text-muted-foreground italic">
                    "dying cells always become dead, no exceptions"
                  </p>
                </div>
              </div>
            </UiCardContent>
          </UiCard>

          <p class="text-muted-foreground mt-4">
            This creates a 3-stage cycle where cells pulse through alive→dying→dead, leaving colorful trails.
          </p>
        </section>

        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            Tips for Creating Patterns
          </h2>

          <div class="space-y-4">
            <UiCard>
              <UiCardContent class="pt-6">
                <h4 class="font-semibold mb-2">
                  1. Think about birth
                </h4>
                <p class="text-muted-foreground mb-2">
                  What neighbor counts make a dead cell come alive?
                </p>
                <ul class="list-disc list-inside space-y-1 text-sm text-muted-foreground pl-4">
                  <li>Too low (like 1) = everything explodes</li>
                  <li>Too high (like 7) = nothing ever happens</li>
                  <li>Sweet spot is usually 2-4</li>
                </ul>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <h4 class="font-semibold mb-2">
                  2. Think about survival
                </h4>
                <p class="text-muted-foreground mb-2">
                  What neighbor counts keep an alive cell alive?
                </p>
                <ul class="list-disc list-inside space-y-1 text-sm text-muted-foreground pl-4">
                  <li>Too few = patterns die immediately</li>
                  <li>Too many = everything stays frozen</li>
                  <li>Usually you want a small range (like 2-3)</li>
                </ul>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <h4 class="font-semibold mb-2">
                  3. Remember the numbers add up to 8
                </h4>
                <p class="text-muted-foreground">
                  If you have <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"53"</code>, you're saying 5+3=8 neighbors total
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <h4 class="font-semibold mb-2">
                  4. Use wildcards when you only care about one state
                </h4>
                <p class="text-muted-foreground">
                  Pattern <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"*3*"</code> is easier than listing <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"530"</code>, <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"431"</code>, <code class="bg-muted px-2 py-1 rounded text-sm font-mono">"332"</code>, etc.
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <h4 class="font-semibold mb-2">
                  5. The order matters
                </h4>
                <p class="text-muted-foreground">
                  Position 0 is for state 0, position 1 is for state 1, etc.
                </p>
              </UiCardContent>
            </UiCard>
          </div>
        </section>

        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">
            Common Patterns to Try
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UiCard>
              <UiCardContent class="pt-6">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">"53"</code>
                <p class="text-sm text-muted-foreground">
                  3 alive neighbors (classic birth rule)
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">"62", "53"</code>
                <p class="text-sm text-muted-foreground">
                  2-3 alive neighbors (classic survival)
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">"*2*"</code>
                <p class="text-sm text-muted-foreground">
                  exactly 2 of something (simple wildcard)
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">"*1*"</code>
                <p class="text-sm text-muted-foreground">
                  exactly 1 of something (sparse activation)
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardContent class="pt-6">
                <code class="bg-muted px-2 py-1 rounded text-sm font-mono block mb-2">"*4*", "*5*"</code>
                <p class="text-sm text-muted-foreground">
                  4-5 of something (needs crowd to activate)
                </p>
              </UiCardContent>
            </UiCard>
          </div>
        </section>

        <section class="mb-12">
          <UiCard>
            <UiCardContent class="pt-6 text-center">
              <h3 class="text-2xl font-bold mb-4">
                Ready to Go ?
              </h3>
              <p class="mb-6 opacity-90">
                Head back to the app and start experimenting with your own patterns!
              </p>
              <NuxtLink to="/app">
                <UiButton
                  variant="secondary"
                  size="lg"
                >
                  <Icon
                    name="lucide:arrow-left"
                    class="size-4 mr-2"
                  />
                  Back to App
                </UiButton>
              </NuxtLink>
            </UiCardContent>
          </UiCard>
        </section>
      </div>
    </div>
  </div>
</template>
