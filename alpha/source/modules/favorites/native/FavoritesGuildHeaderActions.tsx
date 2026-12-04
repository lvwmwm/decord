// Module ID: 18176
// Function ID: 18177
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8068, 12987, 18177, 1113, 3952, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18176 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3952 from "module_3952" /* 3952 */;
import IconButton2 from "IconButton" /* 8068 */;
import AssetRegistryDefault from "AssetRegistry" /* 12987 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18177 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3952.G9fGlP)} maxFontSizeMultiplier={1} />;
}
