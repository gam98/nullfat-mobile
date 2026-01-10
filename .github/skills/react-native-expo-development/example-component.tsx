/**
 * Example React Native component following Null Fat Mobile patterns
 * Demonstrates TypeScript, theming, and component structure
 */

import { Button } from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ExampleCardProps {
  title: string;
  description: string;
  onPress: () => void;
}

export function ExampleCard({ title, description, onPress }: ExampleCardProps) {
  const colors = useAppTheme();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.background.secondary }]}
      onPress={onPress}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {title}
        </Text>
        <Text style={[styles.description, { color: colors.text.secondary }]}>
          {description}
        </Text>
      </View>
      <Button
        title="Ver más"
        variant="outline"
        size="sm"
        onPress={onPress}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});

// Example usage in a screen
export function ExampleScreen() {
  const colors = useAppTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background.main }]}>
      <Text style={[styles.header, { color: colors.text.primary }]}>
        Ejemplos de Componentes
      </Text>
      <ExampleCard
        title="Cálculo Nutricional"
        description="Calcula tus necesidades calóricas basadas en tu perfil"
        onPress={() => console.log('Navigate to nutrition calculator')}
      />
      <ExampleCard
        title="Seguimiento de Comidas"
        description="Registra tus comidas y macronutrientes"
        onPress={() => console.log('Navigate to meal tracking')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});