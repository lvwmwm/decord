// Module ID: 18883
// Function ID: 18884
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8273, 13662, 18884, 1114, 4077, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18883 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import IconButton2 from "IconButton" /* 8273 */;
import AssetRegistryDefault from "AssetRegistry" /* 13662 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18884 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4077.G9fGlP)} maxFontSizeMultiplier={1} />;
}
