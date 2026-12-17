// Module ID: 18557
// Function ID: 18558
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5894, 18558, 2127, 2]
// Exports: default

// Module 18557 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18558, dependencyMap.paths), obj2);
};
