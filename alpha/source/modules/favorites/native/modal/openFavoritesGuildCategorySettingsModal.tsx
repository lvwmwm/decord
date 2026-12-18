// Module ID: 18663
// Function ID: 18664
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5903, 18664, 2127, 2]
// Exports: default

// Module 18663 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18664, dependencyMap.paths), obj2);
};
