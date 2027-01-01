// Module ID: 18968
// Function ID: 18969
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5974, 18969, 2128, 2]
// Exports: default

// Module 18968 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18969, dependencyMap.paths), obj2);
};
