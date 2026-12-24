// Module ID: 18881
// Function ID: 18882
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8271, 13660, 18882, 1114, 4075, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18881 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import IconButton2 from "IconButton" /* 8271 */;
import AssetRegistryDefault from "AssetRegistry" /* 13660 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18882 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4075.G9fGlP)} maxFontSizeMultiplier={1} />;
}
