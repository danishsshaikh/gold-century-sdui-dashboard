import React from 'react';
import { StyleSheet, View } from 'react-native';
import { UnknownComponentFallback } from './components';
import { componentRegistry } from './registry';
import type { SDUIComponentNode, SDUIRenderContext } from './types';

type ScreenRendererProps = {
  components: SDUIComponentNode[];
  context: SDUIRenderContext;
  excludedTypes?: string[];
};

export function ScreenRenderer({
  components,
  context,
  excludedTypes = [],
}: ScreenRendererProps) {
  return (
    <View style={styles.stack}>
      {components
        .filter(component => !excludedTypes.includes(component.type))
        .filter(component => isComponentEnabled(component, context))
        .map(component => {
          const Component = componentRegistry[component.type];

          if (!Component) {
            console.warn(`[SDUI] Unknown component type: ${component.type}`);
            return (
              <UnknownComponentFallback
                context={context}
                key={component.id || component.type}
                type={component.type}
              />
            );
          }

          return (
            <Component
              context={context}
              data={component.data}
              key={component.id || component.type}
            />
          );
        })}
    </View>
  );
}

export function getEnabledComponent(
  components: SDUIComponentNode[],
  type: string,
  context: SDUIRenderContext,
) {
  return components.find(
    component => component.type === type && isComponentEnabled(component, context),
  );
}

function isComponentEnabled(
  component: SDUIComponentNode,
  context: SDUIRenderContext,
) {
  if (!component.feature_flag) {
    return true;
  }

  return context.featureFlags[component.feature_flag] !== false;
}

const styles = StyleSheet.create({
  stack: {
    gap: 18,
  },
});
