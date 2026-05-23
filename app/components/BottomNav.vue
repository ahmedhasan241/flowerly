<script setup lang="ts">
const route = useRoute()
const { navLinks, navLabel } = useFlowerly()
</script>

<template>
  <nav class="bottom-tab" aria-label="Mobile bottom navigation">
    <NuxtLink
      v-for="link in navLinks.slice(0, 4)"
      :key="link.to"
      :to="link.to"
      class="tab"
      :class="{ active: route.path === link.to }"
    >
      <span class="tab-icon" v-html="link.icon" />
      <span class="tab-label">{{ navLabel(link) }}</span>
    </NuxtLink>
  </nav>
</template>
