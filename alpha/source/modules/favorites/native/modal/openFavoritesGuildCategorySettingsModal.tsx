// Module ID: 18723
// Function ID: 18724
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5875, 18724, 2127, 2]
// Exports: default

// Module 18723 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18724, dependencyMap.paths), obj2);
};
