# 🎭 Universal Container Vue

> Elegant and type-safe entity container system for Vue 3

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Vue 3](https://img.shields.io/badge/Vue-3.x-brightgreen.svg)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)

## ✨ Features

- 🎯 **Full TypeScript support** - automatic type extraction from component props
- 🚀 **Promise-based API** - work with entities as promises
- 🔄 **Functional approach** - open entities from anywhere in your code
- 🎨 **Flexible design** - full control over entity appearance (modals, dialogs, popups)
- 📦 **Lightweight** - minimal dependencies
- 🔌 **Easy integration** - single component for all entities

## 📦 Installation

```bash
npm install universal-container-vue
```

## 🚀 Quick Start

### 1. Add GlobalContainer to your app root

```vue
<script setup lang="ts">
import { GlobalContainer } from 'universal-container-vue'
</script>

<template>
  <div id="app">
    <router-view />

    <!-- Add entity container -->
    <GlobalContainer />
  </div>
</template>
```

### 2. Create a modal component

```vue
<!-- ConfirmModal.vue -->
<script setup lang="ts">
defineProps<{
  input: {
    title: string
    message: string
  }
}>()

const emit = defineEmits<{
  (e: 'close', result: boolean): void
  (e: 'cancel', reason: Error): void
}>()

function onConfirm() {
  emit('close', true)
}

function onCancel() {
  emit('cancel', new Error('User cancelled'))
}
</script>

<template>
  <div class="modal">
    <div class="overlay" @click="onCancel" />
    <div class="content">
      <h2>{{ input.title }}</h2>
      <p>{{ input.message }}</p>

      <div class="actions">
        <button @click="onCancel">
          Cancel
        </button>
        <button @click="onConfirm">
          Confirm
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
}

.content {
  position: relative;
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 400px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

button {
  flex: 1;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
}
</style>
```

### 3. Create an entity factory

```ts
// confirmModal.ts
import { createEntityFactory } from 'universal-container-vue'
import { defineAsyncComponent } from 'vue'

const ConfirmModal = defineAsyncComponent(() => import('./ConfirmModal.vue'))

export const confirmModal = createEntityFactory(ConfirmModal)
```

### 4. Use the modal

```vue
<script setup lang="ts">
import { confirmModal } from './confirmModal'

async function handleDelete() {
  try {
    const confirmed = await confirmModal.open({
      title: 'Delete item?',
      message: 'This action cannot be undone',
    })

    if (confirmed) {
      // User confirmed the action
      console.log('Deleting item...')
    }
  }
  catch (error) {
    // User cancelled the action
    console.log('Action cancelled')
  }
}
</script>

<template>
  <button @click="handleDelete">
    Delete
  </button>
</template>
```

## 📚 Usage Examples

### Simple modal without input

```vue
<!-- SimpleModal.vue -->
<script setup lang="ts">
const emit = defineEmits<{
  (e: 'close'): void
}>()

function close() {
  emit('close')
}
</script>

<template>
  <div class="modal">
    <div class="overlay" @click="close" />
    <div class="content">
      <h2>Hello!</h2>
      <button @click="close">
        Close
      </button>
    </div>
  </div>
</template>
```

```ts
// simpleModal.ts
import { createEntityFactory } from 'universal-container-vue'

import SimpleModal from './SimpleModal.vue'

export const simpleModal = createEntityFactory(SimpleModal)

// Usage
async function showSimpleModal() {
  await simpleModal.open() // TypeScript knows props are not needed!
}
```

### Modal with multiple choices

```vue
<!-- ChoiceModal.vue -->
<script setup lang="ts">
interface Choice {
  label: string
  value: string
}

defineProps<{
  input: {
    question: string
    choices: Choice[]
  }
}>()

const emit = defineEmits<{
  (e: 'close', result: string): void
  (e: 'cancel', reason: Error): void
}>()

function onSelect(value: string) {
  emit('close', value)
}

function onCancel() {
  emit('cancel', new Error('cancelled'))
}
</script>

<template>
  <div class="modal">
    <div class="overlay" @click="onCancel" />
    <div class="content">
      <h2>{{ input.question }}</h2>

      <div class="choices">
        <button
          v-for="choice in input.choices"
          :key="choice.value"
          @click="onSelect(choice.value)"
        >
          {{ choice.label }}
        </button>
      </div>
    </div>
  </div>
</template>
```

```ts
// choiceModal.ts
import { createEntityFactory } from 'universal-container-vue'

import ChoiceModal from './ChoiceModal.vue'

export const choiceModal = createEntityFactory(ChoiceModal)

// Usage
async function askUser() {
  try {
    const answer = await choiceModal.open({
      question: 'What is your favorite color?',
      choices: [
        { label: 'Red', value: 'red' },
        { label: 'Blue', value: 'blue' },
        { label: 'Green', value: 'green' },
      ],
    })

    console.log('Selected color:', answer) // answer: string
  }
  catch (error) {
    console.log('User cancelled selection')
  }
}
```

### Input form modal

```vue
<!-- InputModal.vue -->
<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  input: {
    title: string
    placeholder: string
  }
}>()

const emit = defineEmits<{
  (e: 'close', result: string): void
  (e: 'cancel', reason: Error): void
}>()

const inputValue = ref('')

function onSubmit() {
  if (inputValue.value) {
    emit('close', inputValue.value)
  }
}

function onCancel() {
  emit('cancel', new Error('cancelled'))
}
</script>

<template>
  <div class="modal">
    <div class="overlay" @click="onCancel" />
    <div class="content">
      <h2>{{ input.title }}</h2>

      <input
        v-model="inputValue"
        :placeholder="input.placeholder"
        @keyup.enter="onSubmit"
      >

      <div class="actions">
        <button @click="onCancel">
          Cancel
        </button>
        <button :disabled="!inputValue" @click="onSubmit">
          Save
        </button>
      </div>
    </div>
  </div>
</template>
```

```ts
// inputModal.ts
import { createEntityFactory } from 'universal-container-vue'

import InputModal from './InputModal.vue'

export const inputModal = createEntityFactory(InputModal)

// Usage
async function promptUserName() {
  try {
    const name = await inputModal.open({
      title: 'What is your name?',
      placeholder: 'Enter your name',
    })

    console.log('Hello,', name)
  }
  catch (error) {
    console.log('User cancelled input')
  }
}
```

### Nested modals

```vue
<script setup lang="ts">
import { confirmModal } from './confirmModal'
import { inputModal } from './inputModal'

async function openNestedModals() {
  try {
    // Open first modal
    const name = await inputModal.open({
      title: 'Create user',
      placeholder: 'Enter name',
    })

    // Open second modal for confirmation
    const confirmed = await confirmModal.open({
      title: 'Confirm creation',
      message: `Create user ${name}?`,
    })

    if (confirmed) {
      console.log('User created:', name)
    }
  }
  catch (error) {
    console.log('Operation cancelled at some stage')
  }
}
</script>
```

## 🔧 API Reference

### `createEntityFactory(component)`

Creates an entity factory with automatic type inference.

**Parameters:**

- `component` - Vue component to use as entity (modal, dialog, popup, etc.)

**Returns:** `EntityController<Input, Output>`

### `EntityController`

Controller for managing entity instances.

**Methods:**

- `open(props)` - Opens the entity and returns a Promise
- `close(result)` - Closes the entity with a result
- `cancel(reason)` - Cancels the entity with a reason

### Entity component props

Your component should accept the following props:

- `input` - Input data for the entity (automatically typed)

And emit events:

- `close` - For successful closure (with or without result)
- `cancel` - For cancellation (with error reason)

## 🎨 Styling

The library doesn't impose any styles. You have full control over entity appearance through component CSS.

Recommended structure for modals:

```vue
<template>
  <div class="modal">
    <!-- Overlay for background dimming -->
    <div class="overlay" @click="onClose" />

    <!-- Modal content -->
    <div class="content">
      <!-- Your content -->
    </div>
  </div>
</template>
```

## 💡 Best Practices

1. **Use `defineAsyncComponent`** for lazy loading entities
2. **Handle errors** with try/catch when calling `open()`
3. **Type your props** for full TypeScript support
4. **Use emit('cancel')** for user cancellation
5. **Use emit('close')** for successful completion

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

## 📝 License

ISC © [Max Frolov](https://github.com/MoloF)

## 🔗 Links

- [GitHub](https://github.com/MoloF/universal-container-vue)
- [Issues](https://github.com/MoloF/universal-container-vue/issues)

---

Made with ❤️ and Vue 3
