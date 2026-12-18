// Module ID: 18701
// Function ID: 18702
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8201, 13426, 18702, 1114, 4042, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18701 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4042 from "module_4042" /* 4042 */;
import IconButton2 from "IconButton" /* 8201 */;
import AssetRegistryDefault from "AssetRegistry" /* 13426 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18702 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4042.G9fGlP)} maxFontSizeMultiplier={1} />;
}
