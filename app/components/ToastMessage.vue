<script setup lang="ts">
const { toast } = useFlowerly()
</script>

<template>
  <Transition name="toast">
    <div v-if="toast.show" class="toast" :class="toast.type">
      <span class="toast-icon">{{ toast.icon }}</span>
      <span>{{ toast.message }}</span>
    </div>
  </Transition>
</template>
