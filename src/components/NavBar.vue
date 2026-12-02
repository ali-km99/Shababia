<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/Programs', label: 'برامجنا' },
  { to: '/News', label: 'آخر الأخبار' },
  { to: '/about', label: 'عن الشبابية' },
  { to: '/contact', label: 'تواصل معنا' },
]
</script>
<template>
  <header class="site-header" dir="rtl">
    <RouterLink to="/" class="brand" aria-label="راديو الشبابية - الرئيسية"><img src="../assets/imgs/newLogo.png" alt="راديو الشبابية" /></RouterLink>
    <button class="menu-toggle" :aria-expanded="open" aria-label="القائمة" @click="open = !open"><span></span><span></span><span></span></button>
    <nav class="site-nav" :class="{ 'is-open': open }" aria-label="التنقل الرئيسي">
      <RouterLink v-for="item in links" :key="item.to" :to="item.to" @click="open = false">{{ item.label }}</RouterLink>
      <a class="nav-listen" href="#radio-player" @click="open = false">استمع الآن <span>●</span></a>
    </nav>
  </header>
</template>
