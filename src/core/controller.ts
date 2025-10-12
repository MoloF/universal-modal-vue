import type { Component } from 'vue'

import type { EntityContainer, EntityController } from './types'

/**
 * Generate entity id
 */
function generateEntityId(): string {
  return `entity-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/**
 * Entity controller implementation
 * Move from class to function to avoid type errors with open method
 */
function EntityControllerImpl<I, O>(mediator: EntityContainer, component: Component): EntityController<I, O> {
  const entityId = generateEntityId()

  function open(props?: I) {
    return mediator.open<I, O>(entityId, component, props ?? null as I)
  }

  function close(result: O) {
    return mediator.close(entityId, result)
  }

  function cancel(reason: unknown) {
    return mediator.cancel(entityId, reason)
  }

  function destroy() {
    return mediator.destroy(entityId)
  }

  return {
    entityId,
    open: open as EntityController<I, O>['open'],
    close,
    cancel,
    destroy,
  }
}

export function createEntityController<I, O>(mediator: EntityContainer, component: Component) {
  return EntityControllerImpl<I, O>(mediator, component)
}
