<script setup lang="ts">
defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  close: []
  cancel: [result: Error]
}>()

function onClickOutside() {
  emit('cancel', new Error('close outside'))
}

function onClickClose() {
  emit('close')
}
</script>

<template>
  <div
    v-show="show"
    class="modal"
  >
    <div class="overlay" @click="onClickOutside" />
    <div class="content">
      <h1>Basic Modal without layout</h1>
      <button @click="onClickClose">
        Close
      </button>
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
</style>
