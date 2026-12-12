// Module ID: 18445
// Function ID: 18446
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8105, 13200, 18446, 1113, 3961, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18445 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import IconButton2 from "IconButton" /* 8105 */;
import AssetRegistryDefault from "AssetRegistry" /* 13200 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18446 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3961.G9fGlP)} maxFontSizeMultiplier={1} />;
}
