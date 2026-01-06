<script setup lang="ts"></script>

<template>
  <header class="z-20 border-b bg-background/90 backdrop-blur">
    <div class="flex h-16 items-center justify-between lg:h-20 px-11">
      <div class="flex items-center gap-10">
        <NuxtLink
          to="/"
          class="flex items-center gap-3"
        >
          <span class="font-semibold lg:text-lg">Cellaut</span>
        </NuxtLink>
        <UiNavigationMenu
          as="nav"
          class="hidden items-center justify-start gap-8 lg:flex"
        >
          <UiNavigationMenuList class="gap-2">
            <UiNavigationMenuItem>
              <UiNavigationMenuLink as-child>
                <UiButton
                  to="/"
                  size="sm"
                  variant="link"
                >
                  Home
                </UiButton>
              </UiNavigationMenuLink>
            </UiNavigationMenuItem>
            <UiNavigationMenuItem>
              <UiNavigationMenuLink as-child>
                <UiButton
                  to="/app"
                  size="sm"
                  variant="link"
                >
                  App
                </UiButton>
              </UiNavigationMenuLink>
            </UiNavigationMenuItem>
            <UiNavigationMenuItem>
              <UiNavigationMenuLink as-child>
                <UiButton
                  to="/Tutorial"
                  size="sm"
                  variant="link"
                >
                  Tutorial
                </UiButton>
              </UiNavigationMenuLink>
            </UiNavigationMenuItem>
          </UiNavigationMenuList>
        </UiNavigationMenu>
      </div>
    </div>
  </header>
</template>
