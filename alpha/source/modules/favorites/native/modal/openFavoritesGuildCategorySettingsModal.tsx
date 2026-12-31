// Module ID: 18954
// Function ID: 18955
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5974, 18955, 2128, 2]
// Exports: default

// Module 18954 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18955, dependencyMap.paths), obj2);
};
