// Module ID: 18315
// Function ID: 18316
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8045, 13100, 18316, 1113, 3922, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18315 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import IconButton2 from "IconButton" /* 8045 */;
import AssetRegistryDefault from "AssetRegistry" /* 13100 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18316 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3922.G9fGlP)} maxFontSizeMultiplier={1} />;
}
