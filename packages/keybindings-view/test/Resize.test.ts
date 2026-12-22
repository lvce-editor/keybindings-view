import { expect, test } from '@jest/globals'
import type { Dimensions } from '../src/parts/Dimensions/Dimensions.ts'
import type { KeyBindingsState } from '../src/parts/KeyBindingsState/KeyBindingsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as Resize from '../src/parts/Resize/Resize.ts'
import { makeParsedKeyBinding } from './_helpers/fixtures.ts'

const getDimensions = (state: KeyBindingsState): Dimensions => ({
  height: state.height,
  width: state.width,
  x: state.x,
  y: state.y,
})

test('resize - basic dimensions', () => {
  const state = {
    ...createDefaultState(),
    contentPadding: 20,
    width: 300,
  }
  const dimensions: Dimensions = {
    height: 400,
    width: 600,
    x: 0,
    y: 0,
  }
  const newState = Resize.resize(state, dimensions)
  expect(getDimensions(newState)).toStrictEqual(dimensions)
  expect(newState.columnWidth1).toBeCloseTo(193.33333333333334)
  expect(newState.columnWidth2).toBeCloseTo(193.33333333333334)
  expect(newState.columnWidth3).toBeCloseTo(163.33333333333334)
  expect(newState.sourceColumnWidth).toBeCloseTo(newState.columnWidth3 / 2)
})

test('resize - zero width', () => {
  const state = {
    ...createDefaultState(),
    contentPadding: 10,
    width: 100,
  }
  const dimensions: Dimensions = {
    height: 200,
    width: 0,
    x: 0,
    y: 0,
  }
  const newState = Resize.resize(state, dimensions)
  expect(getDimensions(newState)).toStrictEqual(dimensions)
  expect(newState.columnWidth1).toBeCloseTo(-3.3333333333333335)
  expect(newState.columnWidth2).toBeCloseTo(-3.3333333333333335)
  expect(newState.columnWidth3).toBeCloseTo(-33.333333333333336)
})

test('resize - small width', () => {
  const state = {
    ...createDefaultState(),
    contentPadding: 30,
    width: 200,
  }
  const dimensions: Dimensions = {
    height: 300,
    width: 90,
    x: 0,
    y: 0,
  }
  const newState = Resize.resize(state, dimensions)
  expect(getDimensions(newState)).toStrictEqual(dimensions)
  expect(newState.columnWidth1).toBe(20)
  expect(newState.columnWidth2).toBe(20)
  expect(newState.columnWidth3).toBe(-10)
})

test('resize - large width', () => {
  const state = {
    ...createDefaultState(),
    contentPadding: 50,
    width: 500,
  }
  const dimensions: Dimensions = {
    height: 800,
    width: 1200,
    x: 0,
    y: 0,
  }
  const newState = Resize.resize(state, dimensions)
  expect(getDimensions(newState)).toStrictEqual(dimensions)
  expect(newState.columnWidth1).toBeCloseTo(383.3333333333333)
  expect(newState.columnWidth2).toBeCloseTo(383.3333333333333)
  expect(newState.columnWidth3).toBeCloseTo(353.3333333333333)
})

test('resize - keeps the final row at the bottom when the viewport shrinks', () => {
  const state = {
    ...createDefaultState(),
    deltaY: 120,
    finalDeltaY: 120,
    height: 100,
    itemHeight: 10,
    items: Array.from({ length: 20 }, () => makeParsedKeyBinding()),
    searchHeaderHeight: 10,
    tableHeaderHeight: 10,
  }
  const newState = Resize.resize(state, { height: 50, width: 400, x: 0, y: 0 })
  expect(newState.finalDeltaY).toBe(170)
  expect(newState.deltaY).toBe(170)
  expect(newState.minLineY).toBe(17)
  expect(newState.maxLineY).toBe(20)
})
