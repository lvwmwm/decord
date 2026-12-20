// Module ID: 18761
// Function ID: 18762
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8173, 13498, 18762, 1114, 4012, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18761 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import IconButton2 from "IconButton" /* 8173 */;
import AssetRegistryDefault from "AssetRegistry" /* 13498 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18762 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4012.G9fGlP)} maxFontSizeMultiplier={1} />;
}
