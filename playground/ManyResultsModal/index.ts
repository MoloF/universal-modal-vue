import { defineAsyncComponent } from 'vue'

import { createEntityFactory } from '@/index'

const Modal = defineAsyncComponent(() => import('./Modal.vue'))

export const manyResultsModal = createEntityFactory(Modal)
