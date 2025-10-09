import type { Component } from 'vue'

import type { ExtractError } from './factory'

// #region Container

/**
 * Entity instance
 */
export interface EntityInstance<I = unknown, O = unknown> {
  id: string
  component: Component
  props: I
  resolve: (value: O) => void
  reject: (reason?: unknown) => void
}

/**
 * Low-level interface for working with entities
 */
export interface EntityContainer {
  open: <I, O>(component: Component, props: I) => { id: string, promise: Promise<O> }
  close: <T>(id: string, result?: T) => void
  cancel: (id: string, reason?: unknown) => void
  closeAll: () => void
  getEntities: () => EntityInstance[]
}

// #endregion

// #region Controller

/**
 * High-level interface for working with entities
 */
export interface BaseEntityController<I = unknown, O = unknown> {
  open: (props: I) => Promise<O>
  close: (result: O) => void
  cancel: (reason: unknown) => void
}

// It's annoying to pass an argument for the open method, so we make such a hack
export type EntityController<I, O> = BaseEntityController<I, O>
  & I extends ExtractError
  ? { open: () => Promise<O> }
  : { open: (props: I) => Promise<O> }

// #endregion
