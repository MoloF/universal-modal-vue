<script setup lang="ts">
import { GlobalContainer } from '@/index'

import { basicModal } from './BasicModal'
import { circularModal } from './CircularModal'
import { manyResultsModal } from './ManyResultsModal'

async function openBasicModal() {
  try {
    console.log('openBasicModal')
    await basicModal.open()
    console.log('openBasicModal done')
  }
  catch (error) {
    console.error('openBasicModal error', error)
  }
}

async function openManyResultsModal() {
  try {
    console.log('openManyResultsModal')
    const result = await manyResultsModal.open({
      name: 'Hello From Root',
    })
    console.log('openManyResultsModal done', result)
  }
  catch (error) {
    console.error('openManyResultsModal error', error)
  }
}

async function openCircularModal() {
  try {
    console.log('openCircularModal')
    const result = await circularModal.open({
      level: 0,
    })
    console.log('openCircularModal done', result)
  }
  catch (error) {
    console.error('openCircularModal error', error)
  }
}
</script>

<template>
  <div class="playground">
    <h1>Vue Universal Modal Playground v1</h1>

    <div class="buttons">
      <button @click="openBasicModal">
        Basic Modal
      </button>
      <button @click="openManyResultsModal">
        Many Results Modal
      </button>
      <button @click="openCircularModal">
        Circular Modal
      </button>
    </div>

    <GlobalContainer />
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
</style>
