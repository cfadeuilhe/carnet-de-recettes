import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DIFFICULTY_LABELS } from '@/constants/theme';
import type { Recipe } from '@/db/schema';
import { formatMinutes, totalMinutes } from '@/lib/format';
import { FavoriteButton } from './FavoriteButton';

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { colors } = useTheme();
  const duration = formatMinutes(totalMinutes(recipe.prepMinutes, recipe.cookMinutes));

  return (
    <Link href={{ pathname: '/recipe/[id]', params: { id: recipe.id } }} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        {recipe.photoUri ? (
          <Image source={recipe.photoUri} style={styles.photo} contentFit="cover" transition={200} />
        ) : (
          <View style={[styles.photo, styles.placeholder, { backgroundColor: colors.border }]}>
            <Ionicons name="restaurant-outline" size={28} color={colors.text} style={{ opacity: 0.4 }} />
          </View>
        )}

        <View style={styles.body}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
            {recipe.title}
          </Text>
          <Text style={[styles.meta, { color: colors.text }]}>
            {[duration, DIFFICULTY_LABELS[recipe.difficulty], `${recipe.servings} pers.`]
              .filter(Boolean)
              .join(' · ')}
          </Text>
        </View>

        <FavoriteButton recipeId={recipe.id} isFavorite={recipe.isFavorite} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
  },
  photo: { width: 72, height: 72, borderRadius: 10 },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 4 },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 13, opacity: 0.6 },
});
