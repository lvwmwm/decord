// Module ID: 11909
// Function ID: 11910
// Name: ForumTagContextMenu
// Dependencies: [21, 5226, 1114, 11910, 7868, 6115, 10250, 2]
// Exports: default

// Module 11909 (ForumTagContextMenu)
import Fragment from "Fragment" /* 21 */;
import ToastUtils from "ToastUtils" /* 6115 */;
import ClipboardUtils from "ClipboardUtils" /* 7868 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/forums/native/ForumTagContextMenu.tsx");

export default function ForumTagContextMenu(tagId) {
  let intl;
  tagId = tagId.tagId;
  const children = tagId.children;
  const DeveloperMode = tagId(5226).DeveloperMode;
  let obj = {
    label: intl.string(tagId(1114).t["8VG6IY"]),
    IconComponent: tagId(11910).IdIcon,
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
  return jsx(tagId(10250).ContextMenu, { triggerOnLongPress: true, items, enabled, children });
};
