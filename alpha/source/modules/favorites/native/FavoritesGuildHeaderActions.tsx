// Module ID: 18556
// Function ID: 18557
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8178, 13337, 18557, 1114, 4031, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18556 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import IconButton2 from "IconButton" /* 8178 */;
import AssetRegistryDefault from "AssetRegistry" /* 13337 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18557 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4031.G9fGlP)} maxFontSizeMultiplier={1} />;
}
