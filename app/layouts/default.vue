<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const currentTime = ref('9:41')
const { initPreferences, applyPreferences, lang, theme } = useFlowerly()

function updateTime() {
  const now = new Date()
  const hours = now.getHours() % 12 || 12
  const minutes = now.getMinutes().toString().padStart(2, '0')
  currentTime.value = `${hours}:${minutes}`
}

function revealElements() {
  if (!import.meta.client) return

  const elements = document.querySelectorAll<HTMLElement>('.fade-up:not(.observed)')

  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('visible'))
    return
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  })

  elements.forEach((element) => {
    element.classList.add('observed')
    observer.observe(element)
  })
}

onMounted(() => {
  initPreferences()
  updateTime()
  window.setInterval(updateTime, 30000)

  nextTick(revealElements)
})

watch([lang, theme], applyPreferences)

watch(() => route.fullPath, () => {
  menuOpen.value = false
  nextTick(() => window.setTimeout(revealElements, 80))
})
</script>

<template>
  <div class="app-shell" :class="{ 'menu-open': menuOpen }">
    <AppHeader :current-time="currentTime" @open-menu="menuOpen = true" />
    <SideMenu :open="menuOpen" @close="menuOpen = false" />

    <main class="page-wrap">
      <slot />
    </main>

    <ProductModal />
    <ToastMessage />
    <WhatsAppFab />
    <BottomNav />
  </div>
</template>
