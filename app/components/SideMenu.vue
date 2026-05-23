<script setup lang="ts">
defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const route = useRoute()
const { navLinks, t, navLabel } = useFlowerly()
</script>

<template>
  <Transition name="slide">
    <nav v-if="open" class="side-menu" aria-label="Mobile menu">
      <button class="close-menu" aria-label="Close" @click="emit('close')">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M6 18L18 6"/></svg>
      </button>

      <div class="menu-brand">
        <div class="menu-logo">🌷</div>
        <h3>Flowerly</h3>
        <p>{{ t('brand.tagline') }}</p>
      </div>

      <ul class="menu-links">
        <li v-for="link in navLinks" :key="link.to">
          <NuxtLink
            :to="link.to"
            :class="{ active: route.path === link.to }"
            @click="emit('close')"
          >
            <span class="link-icon" v-html="link.icon" />
            {{ navLabel(link) }}
            <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
          </NuxtLink>
        </li>
      </ul>

      <div class="menu-footer">
        <div class="menu-promo">
          <p class="promo-label">{{ t('menu.offer') }}</p>
          <h4>{{ t('menu.discount') }}</h4>
          <p>{{ t('menu.firstOrder') }}</p>
        </div>
      </div>
    </nav>
  </Transition>

  <Transition name="fade">
    <button v-if="open" class="menu-backdrop" aria-label="Close menu" @click="emit('close')" />
  </Transition>
</template>
