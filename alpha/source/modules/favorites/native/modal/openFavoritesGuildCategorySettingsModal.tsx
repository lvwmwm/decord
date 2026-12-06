// Module ID: 18224
// Function ID: 18225
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5754, 18225, 2124, 2]
// Exports: default

// Module 18224 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18225, dependencyMap.paths), obj2);
};
