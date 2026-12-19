// Module ID: 11747
// Function ID: 11748
// Name: ForumTagContextMenu
// Dependencies: [21, 5127, 1114, 11748, 7768, 6017, 10131, 2]
// Exports: default

// Module 11747 (ForumTagContextMenu)
import Fragment from "Fragment" /* 21 */;
import ToastUtils from "ToastUtils" /* 6017 */;
import ClipboardUtils from "ClipboardUtils" /* 7768 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/forums/native/ForumTagContextMenu.tsx");

export default function ForumTagContextMenu(tagId) {
  let intl;
  tagId = tagId.tagId;
  const children = tagId.children;
  const DeveloperMode = tagId(5127).DeveloperMode;
  let obj = {
    label: intl.string(tagId(1114).t["8VG6IY"]),
    IconComponent: tagId(11748).IdIcon,
    action() {
      const obj = ClipboardUtils;
      obj.copy(tagId);
      const obj2 = ToastUtils;
      obj2.presentIdCopied();
    }
  };
  const enabled = DeveloperMode.useSetting();
  intl = tagId(1114).intl;
  const items = [obj];
  return jsx(tagId(10131).ContextMenu, { triggerOnLongPress: true, items, enabled, children });
};
