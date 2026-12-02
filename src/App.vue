<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { RouterView } from 'vue-router'

// Set this to the station's Icecast/SHOUTcast streaming URL when supplied.
const RADIO_STREAM_URL = import.meta.env.VITE_RADIO_STREAM_URL || 'YOUR_STREAM_URL'
const audio = ref<HTMLAudioElement | null>(null)
const playing = ref(false)
const status = ref<'OFFLINE' | 'CONNECTING' | 'LIVE'>('OFFLINE')
const volume = ref(0.75)
const configured = computed(() => RADIO_STREAM_URL !== 'YOUR_STREAM_URL')
function toggleRadio() {
  if (!audio.value) return
  if (!configured.value) { status.value = 'OFFLINE'; return }
  if (playing.value) { audio.value.pause(); playing.value = false; status.value = 'OFFLINE'; return }
  status.value = 'CONNECTING'
  audio.value.volume = volume.value
  audio.value.play().then(() => { playing.value = true }).catch(() => { playing.value = false; status.value = 'OFFLINE' })
}
function onPlaying() { playing.value = true; status.value = 'LIVE' }
function onPause() { playing.value = false; status.value = 'OFFLINE' }
function onError() { playing.value = false; status.value = 'OFFLINE' }
onBeforeUnmount(() => audio.value?.pause())
</script>

<template>
  <RouterView v-slot="{ Component }"><Transition name="page" mode="out-in"><component :is="Component" /></Transition></RouterView>
  <audio ref="audio" :src="configured ? RADIO_STREAM_URL : undefined" preload="none" @playing="onPlaying" @pause="onPause" @error="onError" />
  <aside id="radio-player" class="radio-player" dir="rtl" aria-label="مشغل راديو الشبابية">
    <div class="radio-brand"><img src="./assets/imgs/newLogo.png" alt=""/><div><strong>راديو الشبابية</strong><span><i :class="{ active: status === 'LIVE' }"></i>{{ status === 'LIVE' ? 'LIVE' : status === 'CONNECTING' ? 'CONNECTING' : 'OFFLINE' }}</span></div></div>
    <button class="radio-toggle" @click="toggleRadio" :aria-label="playing ? 'إيقاف مؤقت' : 'استمع الآن'">{{ playing ? 'Ⅱ' : '▶' }}</button>
    <div class="radio-message">{{ configured ? (status === 'LIVE' ? 'أنت على الهواء مباشرة' : status === 'CONNECTING' ? 'جارٍ الاتصال بالبث…' : 'استمع إلى البث المباشر') : 'رابط البث سيضاف عند توفره' }}</div>
    <label class="volume-control" aria-label="مستوى الصوت">◖<input v-model.number="volume" type="range" min="0" max="1" step="0.05" @input="audio && (audio.volume = volume)" /></label>
  </aside>
</template>
