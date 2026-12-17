// Module ID: 18595
// Function ID: 18596
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8186, 13403, 18596, 1114, 4034, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18595 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4034 from "module_4034" /* 4034 */;
import IconButton2 from "IconButton" /* 8186 */;
import AssetRegistryDefault from "AssetRegistry" /* 13403 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18596 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4034.G9fGlP)} maxFontSizeMultiplier={1} />;
}
