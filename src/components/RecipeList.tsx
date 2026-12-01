import { FlashList } from '@shopify/flash-list';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { View } from 'react-native';

import { recipeListQuery } from '@/db/queries';
import { EmptyState } from './EmptyState';
import { RecipeCard } from './RecipeCard';
import { useTheme } from '@react-navigation/native';

export function RecipeList({ onlyFavorites = false }: { onlyFavorites?: boolean }) {
  // useLiveQuery relance la requête dès que la table `recipes` change
  const { data } = useLiveQuery(recipeListQuery(onlyFavorites), [onlyFavorites]);
  const { colors } = useTheme();

  return (
    <FlashList
      data={data}
      keyExtractor={(r) => String(r.id)}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      contentContainerStyle={{ padding: 16, backgroundColor: colors.background, flexGrow: 1 }}
      contentInsetAdjustmentBehavior="automatic"
      ListEmptyComponent={
        onlyFavorites ? (
          <EmptyState
            icon="heart-outline"
            title="Aucun favori"
            message="Touchez le cœur d’une recette pour la retrouver ici."
          />
        ) : (
          <EmptyState icon="book-outline" title="Aucune recette pour l’instant" />
        )
      }
    />
  );
}
