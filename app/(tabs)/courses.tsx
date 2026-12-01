import { EmptyState } from '@/components/EmptyState';

// À construire à l'étape 6 : liste générée à partir de plusieurs recettes
export default function ShoppingListScreen() {
  return (
    <EmptyState
      icon="cart-outline"
      title="Liste de courses"
      message="Bientôt : sélectionnez des recettes pour générer votre liste."
    />
  );
}
