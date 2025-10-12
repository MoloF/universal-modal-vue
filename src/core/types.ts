import type { Component } from 'vue'

import type { ExtractError } from './factory'

// #region Container

/**
 * Entity instance
 */
export interface EntityInstance<I = unknown, O = unknown> {
  id: string
  show: boolean
  component: Component
  props: I
  resolve: (value: O) => void
  reject: (reason?: unknown) => void
}

/**
 * Low-level interface for working with entities
 */
export interface EntityContainer {
  open: <I, O>(id: string, component: Component, props: I) => Promise<O>
  close: <T>(id: string, result?: T) => void
  cancel: (id: string, reason?: unknown) => void
  destroy: (id: string) => void
  closeAll: () => void
  getEntities: () => EntityInstance[]
}

// #endregion

// #region Controller

/**
 * High-level interface for working with entities
 */
export interface EntityController<I, O> {
  entityId: string
  open: I extends ExtractError
    ? () => Promise<O>
    : (props: I) => Promise<O>
  close: (result: O) => void
  cancel: (reason: unknown) => void
  destroy: () => void
}

// #endregion
