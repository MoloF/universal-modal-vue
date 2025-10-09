import type { Component } from 'vue'

import type { BaseEntityController, EntityContainer, EntityController } from './types'

/**
 * Entity controller implementation
 */
class EntityControllerImpl<I, O> implements BaseEntityController<I, O> {
  constructor(
    private readonly mediator: EntityContainer,
    private readonly component: Component,
  ) {
  }

  private entityId: string | null = null

  open(props?: I): Promise<O> {
    const { id, promise } = this.mediator.open<I, O>(
      this.component,
      props as I,
    )
    this.entityId = id
    return promise
  }

  close(result: O) {
    const { entityId } = this
    if (!entityId) {
      return
    }
    this.entityId = null
    return this.mediator.close(entityId, result)
  }

  cancel(reason: unknown) {
    const { entityId } = this
    if (!entityId) {
      return
    }
    this.entityId = null
    return this.mediator.cancel(entityId, reason)
  }
}

export function createEntityController<I, O>(mediator: EntityContainer, component: Component) {
  return new EntityControllerImpl<I, O>(mediator, component) satisfies EntityController<I, O>
}
