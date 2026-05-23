<script setup lang="ts">
const {
  contactForm,
  openWhatsApp,
  submitForm,
  phoneDisplay,
  formattedPhone,
  t
} = useFlowerly()
</script>

<template>
  <section class="page page-contact">
    <div class="contact-hero fade-up">
      <p class="eyebrow">{{ t('contact.eyebrow') }}</p>
      <h1>{{ t('contact.title') }} 💐</h1>
      <p>{{ t('contact.subtitle') }}</p>
    </div>

    <button class="wa-big fade-up" style="--d:.08s" @click="openWhatsApp()">
      <div class="wa-big-left">
        <div class="wa-big-icon">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor">
            <path d="M16 0C7.2 0 0 7.2 0 16c0 2.8.8 5.5 2.2 7.9L0 32l8.4-2.2c2.3 1.3 4.9 1.9 7.6 1.9 8.8 0 16-7.2 16-16S24.8 0 16 0zm7.3 19.3c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5-.1-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7-.2 0-.5 0-.8 0-.3 0-.7.1-1.1.5s-1.5 1.5-1.5 3.6c0 2.1 1.5 4.2 1.7 4.5.2.3 3 4.6 7.3 6.5 1 .4 1.8.7 2.4.9.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.2-.4-.3-.8-.5z"/>
          </svg>
        </div>
        <div>
          <h3>{{ t('contact.whatsappTitle') }}</h3>
          <p>{{ t('contact.whatsappText') }}</p>
        </div>
      </div>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>
    </button>

    <div class="contact-layout">
      <div class="contact-grid">
        <a :href="`tel:${phoneDisplay}`" class="contact-tile fade-up" style="--d:.12s">
          <div class="tile-icon pink-tile">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF6B8B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16v3a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 1.7l.7 2.5a2 2 0 0 1-.5 2L9 10.5a16 16 0 0 0 4.5 4.5l1.3-1.3a2 2 0 0 1 2-.5l2.5.7a2 2 0 0 1 1.7 2z"/></svg>
          </div>
          <p>{{ t('contact.call') }}</p>
          <h4>{{ formattedPhone }}</h4>
        </a>

        <a href="mailto:hello@flowerly.com" class="contact-tile fade-up" style="--d:.16s">
          <div class="tile-icon peach-tile">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFB347" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>
          </div>
          <p>{{ t('contact.email') }}</p>
          <h4>hello@flowerly.com</h4>
        </a>
      </div>

      <form class="contact-form fade-up" style="--d:.2s" @submit.prevent="submitForm">
        <div class="field">
          <label for="name">{{ t('contact.name') }}</label>
          <input id="name" v-model="contactForm.name" type="text" :placeholder="t('contact.namePlaceholder')" />
        </div>

        <div class="field">
          <label for="phone">{{ t('contact.phone') }}</label>
          <input id="phone" v-model="contactForm.phone" type="tel" :placeholder="t('contact.phonePlaceholder')" />
        </div>

        <div class="field">
          <label for="message">{{ t('contact.message') }}</label>
          <textarea id="message" v-model="contactForm.message" :placeholder="t('contact.messagePlaceholder')" />
        </div>

        <button class="btn btn-primary btn-full" type="submit">{{ t('contact.submit') }}</button>
      </form>
    </div>
  </section>
</template>
