<script setup lang="ts">
const {
  selectedProduct,
  closeProduct,
  addToCart,
  orderWhatsApp,
  t,
  productName,
  productCategory,
  productDescription,
  productIncludes
} = useFlowerly()

watch(selectedProduct, (product) => {
  if (import.meta.client) {
    document.body.style.overflow = product ? 'hidden' : ''
  }
}, { immediate: true })

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Transition name="modal">
    <div v-if="selectedProduct" class="modal-backdrop" @click="closeProduct">
      <div class="product-modal" @click.stop>
        <button class="modal-close" aria-label="Close product details" @click="closeProduct">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M6 18L18 6"/></svg>
        </button>

        <div class="modal-img" :style="{ background: selectedProduct.gradient }">
          <div class="product-flower" v-html="selectedProduct.svg" />
        </div>

        <div class="modal-content">
          <p class="product-cat">{{ productCategory(selectedProduct) }}</p>
          <h2>{{ productName(selectedProduct) }}</h2>

          <div class="modal-meta">
            <span>★ {{ selectedProduct.rating }} ({{ selectedProduct.reviews }} {{ t('product.reviews') }})</span>
            <span>{{ selectedProduct.price }} EGP</span>
          </div>

          <p class="modal-desc">{{ productDescription(selectedProduct) }}</p>

          <div class="includes">
            <h4>{{ t('product.included') }}</h4>
            <ul>
              <li v-for="item in productIncludes(selectedProduct)" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div class="modal-actions">
            <button class="btn btn-secondary btn-full" @click="addToCart(selectedProduct)">
              {{ t('product.add') }}
            </button>
            <button class="btn btn-primary btn-full" @click="orderWhatsApp(selectedProduct)">
              {{ t('product.order') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
