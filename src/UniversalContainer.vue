<script setup lang="ts">
import { computed } from 'vue'

import { entityContainer } from './core/container'

const entities = computed(() => entityContainer.getEntities())
</script>

<template>
  <Teleport to="body">
    <Component
      :is="entity.component"
      v-for="entity in entities"
      :key="entity.id"
      :input="entity.props"
      :show="entity.show"
      @close="entityContainer.close(entity.id, $event)"
      @cancel="entityContainer.cancel(entity.id, $event)"
    />
  </Teleport>
</template>
