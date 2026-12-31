// Module ID: 11357
// Function ID: 11358
// Name: openConjureContextualComposer
// Dependencies: [19, 5836, 21, 5835, 11358, 2]
// Exports: default

// Module 11357 (openConjureContextualComposer)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureContextualComposerSheet from "ConjureContextualComposerSheet" /* 11358 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/native/openConjureContextualComposer.tsx");

export default function openConjureContextualComposer(target) {
  const length = ActionSheetStore.getStack().length;
  let str = "replaceAll";
  if (length < 3) {
    let str2 = "stack";
    if (2 === length) {
      str2 = "replaceTopSheet";
    }
    str = str2;
  }
  const tmp = ActionSheetActionCreators;
  const showActionSheet = tmp.showActionSheet;
  const obj = { key: ConjureContextualComposerSheet.CONJURE_CONTEXTUAL_COMPOSER_SHEET_KEY, content: null, stackingBehavior: str };
  showActionSheet(obj);
};
