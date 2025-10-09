<script setup lang="ts">
import { computed } from 'vue'

import { entityContainer } from './core/container'

const entities = computed(() => entityContainer.getEntities())
</script>

<template>
  <Teleport to="body">
    <template
      v-for="entity in entities"
      :key="entity.id"
    >
      <Component
        :is="entity.component"
        :input="entity.props"
        @close="entityContainer.close(entity.id, $event)"
        @cancel="entityContainer.cancel(entity.id, $event)"
      />
    </template>
  </Teleport>
</template>
