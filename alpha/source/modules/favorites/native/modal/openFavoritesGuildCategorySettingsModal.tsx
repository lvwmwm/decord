// Module ID: 18880
// Function ID: 18881
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5974, 18881, 2128, 2]
// Exports: default

// Module 18880 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18881, dependencyMap.paths), obj2);
};
