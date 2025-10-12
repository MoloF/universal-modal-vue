import type { Component, ComponentInstance } from 'vue'

import { markRaw, onUnmounted } from 'vue'

import type { EntityController } from './types'

import { entityContainer } from './container'
import { createEntityController } from './controller'

export type ExtractError = '__error'

/**
 * Input extractor
 * Run all keys on the InputName,
 * if it matches, return the type of the value
 */
export type ExtractInputFromProps<T, K extends PropertyKey = 'input'>
  = K extends keyof T
    ? T[K]
    : ExtractError

/**
 * Output extractor
 * Run all keys on the OutputName,
 * if it matches, return the type of the argument from the callback function
 */
export type ExtractOutputFromProps<T, K extends PropertyKey = 'onClose'> = K extends keyof T
  ? NonNullable<T[K]> extends ((result: infer R) => any)
    ? R
    : never
  : never

/**
 * Extract props type from component
 */
export type ExtractPropsFromComponent<T extends Component> = ComponentInstance<T>['$props']

/**
 * Create entity composable
 */
export function createEntityComposable<I, O>(component: Component): EntityController<I, O> {
  const controller = createEntityController<I, O>(
    entityContainer,
    markRaw(component),
  )

  onUnmounted(() => {
    entityContainer.destroy(controller.entityId)
  })

  return controller
}

/**
 * Create entity factory
 */
export function createEntityFactory<
  C extends Component,
  P = ExtractPropsFromComponent<C>,
  I = ExtractInputFromProps<P>,
  O = ExtractOutputFromProps<P>,
>(component: C): () => EntityController<I, O> {
  return () => createEntityComposable<I, O>(component)
}
