// Module ID: 18076
// Function ID: 18077
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5719, 18077, 2123, 2]
// Exports: default

// Module 18076 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18077, dependencyMap.paths), obj2);
};
