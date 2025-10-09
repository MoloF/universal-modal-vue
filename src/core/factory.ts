import type { Component, ComponentInstance } from 'vue'

import { markRaw } from 'vue'

import type { EntityController } from './types'

import { entityContainer } from './container'
import { createEntityController } from './controller'

export type ExtractError = '__error'

/**
 * Input extractor
 * Run all keys on the InputName,
 * if it matches, return the type of the value
 */
export type ExtractInputFromProps<T, InputName = 'input'>
  = T extends {
    [K in keyof T as K extends InputName
      ? K
      : ExtractError
    ]: infer R // Here we extract the value
  }
    ? R
    : ExtractError

/**
 * Output extractor
 * Run all keys on the OutputName,
 * if it matches, return the type of the argument from the callback function
 */
export type ExtractOutputFromProps<T, OutputName = 'onClose'>
  = T extends {
    [K in keyof T as K extends OutputName
      ? K
      : never
    ]: (result: infer R) => any // Here we extract the result
  }
    ? R
    : never

/**
 * Extract props type from component
 */
export type ExtractPropsFromComponent<T extends Component> = ComponentInstance<T>['$props']

/**
 * Create entity factory
 */
export function createEntityFactory<
  C extends Component,
  P = ExtractPropsFromComponent<C>,
  I = ExtractInputFromProps<P>,
  O = ExtractOutputFromProps<P>,
>(component: C): EntityController<I, O> {
  return createEntityController<I, O>(
    entityContainer,
    markRaw(component),
  )
}
