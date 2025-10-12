<script setup lang="ts">
import { ref } from 'vue'

import { UniversalContainer } from '@/index'

import Example from './Example.vue'

const key = ref(0)

function reset() {
  key.value++
}
</script>

<template>
  <div
    :key="key"
    class="playground"
  >
    <div class="header">
      <h1>Vue Universal Container Playground v1</h1>
      <button @click="reset">
        Reset (trigger onMounted)
      </button>
    </div>

    <hr>

    <Example />

    <UniversalContainer />
  </div>
</template>

<style scoped>
.playground {
  padding: 24px;
}

.buttons {
  display: flex;
  gap: 12px;
}

button {
  padding: 12px 24px;
  background-color: #000;
  color: #fff;
  border-radius: 12px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
}

.header {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
