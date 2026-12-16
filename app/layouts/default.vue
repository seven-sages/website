<script setup lang="ts">
const drawer = ref()

function toggleDrawer() {
  drawer.value.toggle(true)
}
</script>

<template>
  <main>
    <LayoutMobileNavbar ref="drawer" />
    <LayoutNavbar
      :index="false"
      @toggle-drawer="toggleDrawer"
    />
    <div
      ref="main"
      class="min-h-[calc(100dvh-12rem)] bg-[#FCFCFA]"
    >
      <slot />
    </div>
    <LayoutFooter />
  </main>
</template>

<style></style>
