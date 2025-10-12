import type { Component } from 'vue'

import { ref } from 'vue'

import type { EntityContainer, EntityInstance } from './types'

/**
 * Implementation of entity container
 */
class EntityContainerImpl implements EntityContainer {
  private entities = ref<Map<string, EntityInstance<any, any>>>(new Map())

  /**
   * Open entity and get promise with result
   */
  open<I, O>(
    id: string,
    component: Component,
    props: I,
  ): Promise<O> {
    return new Promise<O>((resolve, reject) => {
      // TODO: Is it necessary to add some kind of check to complete the previous result?
      if (this.entities.value.has(id)) {
        const entity = this.entities.value.get(id)!
        entity.resolve = resolve
        entity.reject = reject
        entity.show = true
      }
      else {
        this.entities.value.set(id, {
          id,
          show: true,
          component,
          props,
          resolve,
          reject,
        })
      }
    })
  }

  /**
   * Resolve entity with result
   */
  close(entityId: string, result: unknown): void {
    if (this.entities.value.has(entityId)) {
      const entity = this.entities.value.get(entityId)!
      entity.show = false
      entity.resolve(result)
    }
  }

  /**
   * Reject entity with error
   */
  cancel(entityId: string, reason?: unknown): void {
    if (this.entities.value.has(entityId)) {
      const entity = this.entities.value.get(entityId)!
      entity.show = false
      entity.reject(reason)
    }
  }

  /**
   * Destroy entity
   */
  destroy(entityId: string): void {
    console.log('destroy', entityId, this.entities.value)
    if (!this.entities.value.has(entityId)) {
      return
    }

    this.entities.value.get(entityId)!.reject('Entity destroyed')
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
