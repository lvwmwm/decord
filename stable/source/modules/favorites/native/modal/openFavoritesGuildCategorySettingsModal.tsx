// Module ID: 17911
// Function ID: 17912
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [6188, 17912, 2121, 2]
// Exports: default

// Module 17911 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(17912, dependencyMap.paths), obj2);
};
