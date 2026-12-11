// Module ID: 18384
// Function ID: 18385
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8095, 13168, 18385, 1113, 3959, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18384 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import IconButton2 from "IconButton" /* 8095 */;
import AssetRegistryDefault from "AssetRegistry" /* 13168 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18385 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3959.G9fGlP)} maxFontSizeMultiplier={1} />;
}
