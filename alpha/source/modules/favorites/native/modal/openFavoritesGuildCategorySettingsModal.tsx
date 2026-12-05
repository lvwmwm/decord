// Module ID: 18223
// Function ID: 18224
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5754, 18224, 2124, 2]
// Exports: default

// Module 18223 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18224, dependencyMap.paths), obj2);
};
