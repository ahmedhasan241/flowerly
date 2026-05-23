<script setup lang="ts">
const route = useRoute()
const { openWhatsApp } = useFlowerly()
</script>

<template>
  <Transition name="fade">
    <button
      v-if="route.path !== '/contact'"
      class="whatsapp-fab"
      aria-label="WhatsApp"
      @click="openWhatsApp()"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor">
        <path d="M16 0C7.2 0 0 7.2 0 16c0 2.8.8 5.5 2.2 7.9L0 32l8.4-2.2c2.3 1.3 4.9 1.9 7.6 1.9 8.8 0 16-7.2 16-16S24.8 0 16 0zm7.3 19.3c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5-.1-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7-.2 0-.5 0-.8 0-.3 0-.7.1-1.1.5s-1.5 1.5-1.5 3.6c0 2.1 1.5 4.2 1.7 4.5.2.3 3 4.6 7.3 6.5 1 .4 1.8.7 2.4.9.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.2-.4-.3-.8-.5z"/>
      </svg>
    </button>
  </Transition>
</template>
