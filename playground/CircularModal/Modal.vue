<script setup lang="ts">
import { useCircularModal } from '.'

const props = defineProps<{
  show: boolean
  input: {
    level: number
  }
}>()

const emit = defineEmits<{
  close: []
  cancel: [result: Error]
}>()

function onClickCancel() {
  emit('cancel', new Error('close'))
}

function onClickClose() {
  emit('close')
}

const circularModal = useCircularModal()

async function onClickOpenNewModal() {
  await circularModal.open({
    level: props.input.level + 1,
  })
}
</script>

<template>
  <div
    v-show="show"
    class="modal"
  >
    <div class="overlay" @click="onClickCancel" />
    <div class="content">
      <h1>Circular Modal - #{{ input.level + 1 }} - {{ show }}</h1>
      <div class="actions">
        <button @click="onClickClose">
          Close
        </button>
        <button @click="onClickOpenNewModal">
          Open New Modal
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: -1;
}

.content {
  width: 420px;
  padding: 18px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
  text-align: center;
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

.actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
