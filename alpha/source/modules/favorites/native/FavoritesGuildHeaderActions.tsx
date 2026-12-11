// Module ID: 18405
// Function ID: 18406
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8100, 13185, 18406, 1113, 3961, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18405 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import IconButton2 from "IconButton" /* 8100 */;
import AssetRegistryDefault from "AssetRegistry" /* 13185 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18406 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3961.G9fGlP)} maxFontSizeMultiplier={1} />;
}
