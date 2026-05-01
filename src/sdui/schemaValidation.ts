import type { SDUIResponse } from './types';

export function assertValidSDUIResponse(
  value: unknown,
): asserts value is SDUIResponse {
  if (!isRecord(value)) {
    throw new Error('Schema response must be an object');
  }

  const screen = value.screen;

  if (!isRecord(screen)) {
    throw new Error('Schema response missing screen object');
  }

  if (
    typeof screen.screen_id !== 'string' ||
    typeof screen.version !== 'string'
  ) {
    throw new Error('Schema screen must include screen_id and version');
  }

  if (!isRecord(screen.feature_flags)) {
    throw new Error('Schema screen must include feature_flags object');
  }

  if (!Array.isArray(screen.components)) {
    throw new Error('Schema screen must include components array');
  }

  screen.components.forEach((component, index) => {
    if (!isRecord(component)) {
      throw new Error(`Component at index ${index} must be an object`);
    }

    if (typeof component.type !== 'string') {
      throw new Error(`Component at index ${index} must include a string type`);
    }

    if (!('data' in component)) {
      throw new Error(`Component ${component.type} must include data`);
    }
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
