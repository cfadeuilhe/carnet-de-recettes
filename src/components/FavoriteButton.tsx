import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { ACCENT } from '@/constants/theme';
import { setFavorite } from '@/db/queries';

type Props = { recipeId: number; isFavorite: boolean; size?: number };

export function FavoriteButton({ recipeId, isFavorite, size = 22 }: Props) {
  return (
    <Pressable
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      onPress={() => setFavorite(recipeId, !isFavorite)}
    >
      <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={size} color={ACCENT} />
    </Pressable>
  );
}
