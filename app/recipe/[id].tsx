import { useTheme } from '@react-navigation/native';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { FavoriteButton } from '@/components/FavoriteButton';
import { ACCENT, DIFFICULTY_LABELS } from '@/constants/theme';
import { recipeDetailQuery } from '@/db/queries';
import { formatMinutes, formatQuantity } from '@/lib/format';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipeId = Number(id);
  const { colors } = useTheme();
  const { data: recipe, updatedAt } = useLiveQuery(recipeDetailQuery(recipeId), [recipeId]);

  // updatedAt est indéfini tant que la première requête n'a pas répondu
  if (!updatedAt) return null;
  if (!recipe) return <EmptyState icon="alert-circle-outline" title="Recette introuvable" />;

  const meta = [
    recipe.prepMinutes ? `Préparation ${formatMinutes(recipe.prepMinutes)}` : null,
    recipe.cookMinutes ? `Cuisson ${formatMinutes(recipe.cookMinutes)}` : null,
    DIFFICULTY_LABELS[recipe.difficulty],
    `${recipe.servings} personnes`,
  ].filter(Boolean);

  return (
    <>
      <Stack.Screen
        options={{
          title: recipe.title,
          headerRight: () => <FavoriteButton recipeId={recipe.id} isFavorite={recipe.isFavorite} />,
        }}
      />
      <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]} contentInsetAdjustmentBehavior="automatic">
        {recipe.photoUri ? (
          <Image source={recipe.photoUri} style={styles.photo} contentFit="cover" />
        ) : null}

        <Text style={[styles.title, { color: colors.text }]}>{recipe.title}</Text>
        {recipe.description ? (
          <Text style={[styles.description, { color: colors.text }]}>{recipe.description}</Text>
        ) : null}

        <Text style={[styles.meta, { color: colors.text }]}>{meta.join(' · ')}</Text>

        {recipe.recipeTags.length > 0 ? (
          <View style={styles.tags}>
            {recipe.recipeTags.map(({ tag }) => (
              <View key={tag.id} style={[styles.tag, { borderColor: ACCENT }]}>
                <Text style={{ color: ACCENT, fontSize: 13 }}>{tag.name}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <Text style={[styles.section, { color: colors.text }]}>Ingrédients</Text>
        {recipe.ingredients.map((ing) => {
          const qty = formatQuantity(ing.quantity, ing.unit);
          return (
            <View key={ing.id} style={styles.ingredientRow}>
              <Text style={[styles.bullet, { color: ACCENT }]}>•</Text>
              <Text style={[styles.body, { color: colors.text }]}>
                {qty ? <Text style={styles.bold}>{qty} </Text> : null}
                {ing.name}
              </Text>
            </View>
          );
        })}

        <Text style={[styles.section, { color: colors.text }]}>Étapes</Text>
        {recipe.steps.map((step, index) => (
          <View key={step.id} style={styles.stepRow}>
            <View style={[styles.stepNumber, { backgroundColor: ACCENT }]}>
              <Text style={styles.stepNumberText}>{index + 1}</Text>
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[styles.body, { color: colors.text }]}>{step.text}</Text>
              {step.timerMinutes ? (
                <Text style={{ color: ACCENT, fontSize: 13 }}>⏱ {formatMinutes(step.timerMinutes)}</Text>
              ) : null}
            </View>
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 12, paddingBottom: 48 },
  photo: { width: '100%', aspectRatio: 4 / 3, borderRadius: 16 },
  title: { fontSize: 26, fontWeight: '700' },
  description: { fontSize: 15, opacity: 0.8, lineHeight: 21 },
  meta: { fontSize: 14, opacity: 0.6 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  section: { fontSize: 19, fontWeight: '700', marginTop: 16 },
  ingredientRow: { flexDirection: 'row', gap: 8 },
  bullet: { fontSize: 16, lineHeight: 22 },
  body: { fontSize: 15, lineHeight: 22, flexShrink: 1 },
  bold: { fontWeight: '600' },
  stepRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNumber: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  stepNumberText: { color: 'white', fontWeight: '700', fontSize: 13 },
});
