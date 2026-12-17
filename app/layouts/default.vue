<script setup lang="ts">
const drawer = ref()

function toggleDrawer() {
  drawer.value.toggle(true)
}
</script>

<template>
  <div>
    <LayoutMobileNavbar ref="drawer" />
    <LayoutNavbar @toggle-drawer="toggleDrawer" />
    <main
      id="main"
      class="min-h-[calc(100dvh-12rem)] bg-[#FCFCFA]"
    >
      <slot />
    </main>
    <LayoutFooter />
  </div>
</template>

<style></style>
