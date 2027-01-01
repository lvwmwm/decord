// Module ID: 19006
// Function ID: 19007
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8274, 13864, 19007, 1114, 4077, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 19006 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import IconButton2 from "IconButton" /* 8274 */;
import AssetRegistryDefault from "AssetRegistry" /* 13864 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 19007 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4077.G9fGlP)} maxFontSizeMultiplier={1} />;
}
