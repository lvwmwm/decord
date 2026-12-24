// Module ID: 11904
// Function ID: 11905
// Name: ForumTagContextMenu
// Dependencies: [21, 5224, 1114, 11905, 7866, 6113, 10245, 2]
// Exports: default

// Module 11904 (ForumTagContextMenu)
import Fragment from "Fragment" /* 21 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/forums/native/ForumTagContextMenu.tsx");

export default function ForumTagContextMenu(tagId) {
  let intl;
  tagId = tagId.tagId;
  const children = tagId.children;
  const DeveloperMode = tagId(5224).DeveloperMode;
  let obj = {
    label: intl.string(tagId(1114).t["8VG6IY"]),
    IconComponent: tagId(11905).IdIcon,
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
  return jsx(tagId(10245).ContextMenu, { triggerOnLongPress: true, items, enabled, children });
};
