// Module ID: 17948
// Function ID: 17949
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8002, 13232, 17949, 1112, 3877, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 17948 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3877 from "module_3877" /* 3877 */;
import IconButton2 from "IconButton" /* 8002 */;
import AssetRegistryDefault from "AssetRegistry" /* 13232 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 17949 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3877.G9fGlP)} maxFontSizeMultiplier={1} />;
}
