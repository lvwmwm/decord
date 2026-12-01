// Module ID: 17892
// Function ID: 17893
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 7945, 13175, 17893, 1112, 3858, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 17892 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3858 from "module_3858" /* 3858 */;
import IconButton2 from "IconButton" /* 7945 */;
import AssetRegistryDefault from "AssetRegistry" /* 13175 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 17893 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3858.G9fGlP)} maxFontSizeMultiplier={1} />;
}
