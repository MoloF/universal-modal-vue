import type { Component } from 'vue'

import { ref } from 'vue'

import type { EntityContainer, EntityInstance } from './types'

/**
 * Implementation of entity container
 */
class EntityContainerImpl implements EntityContainer {
  private entities = ref<Map<string, EntityInstance<any, any>>>(new Map())

  private generateId(): string {
    return `entity-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  }

  /**
   * Open entity and get promise with result
   */
  open<I, O>(
    component: Component,
    props: I,
  ): { id: string, promise: Promise<O> } {
    const id = this.generateId()

    const promise = new Promise<O>((resolve, reject) => {
      this.entities.value.set(id, {
        id,
        component,
        props,
        resolve,
        reject,
      })
    })

    return {
      id,
      promise,
    }
  }

  /**
   * Close entity with result
   */
  close(entityId: string, result: unknown): void {
    if (!this.entities.value.has(entityId)) {
      return
    }

    const entity = this.entities.value.get(entityId)!
    entity.resolve(result)
    this.entities.value.delete(entityId)
  }

  /**
   * Close entity with error
   */
  cancel(entityId: string, reason?: unknown): void {
    if (!this.entities.value.has(entityId)) {
      return
    }

    const entity = this.entities.value.get(entityId)!
    entity.reject(reason)

    this.entities.value.delete(entityId)
  }

  /**
   * Close all entities
   */
  closeAll(): void {
    this.entities.value.forEach(entity => entity.reject('All entities closed'))
    this.entities.value.clear()
  }

  /**
   * Get all active entities
   */
  getEntities(): EntityInstance[] {
    return Array.from(this.entities.value.values())
  }
}

// Singleton instance
export const entityContainer: EntityContainer = new EntityContainerImpl()
