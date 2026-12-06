// Module ID: 18261
// Function ID: 18262
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8038, 13047, 18262, 1113, 3920, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18261 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3920 from "module_3920" /* 3920 */;
import IconButton2 from "IconButton" /* 8038 */;
import AssetRegistryDefault from "AssetRegistry" /* 13047 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18262 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3920.G9fGlP)} maxFontSizeMultiplier={1} />;
}
