// Module ID: 19416
// Function ID: 19417
// Name: ContentInventoryEntryRow
// Dependencies: [19, 5340, 21, 504, 8883, 19417, 19424, 2]
// Exports: default

// Module 19416 (ContentInventoryEntryRow)
import Fragment from "Fragment" /* 21 */;
import GamingLikeEntryRowDefault from "GamingLikeEntryRow" /* 19417 */;
import CustomStatusEntryRowDefault from "CustomStatusEntryRow" /* 19424 */;
import react from "react" /* 19 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/icymi/native/ContentInventoryEntryRow.tsx");

export default function ContentInventoryEntryRow(content) {
  content = content.content;
  let flag = content.renderForScreenshot;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = content.visible;
  const items = [RelationshipStore];
  const obj = content(504);
  if (obj.useStateFromStores(items, () => RelationshipStore.isBlockedOrIgnored(content.author_id))) {
    return null;
  } else {
    const content_type = content.content_type;
    if (content(8883).ContentInventoryEntryType.TOP_GAME !== content_type) {
      if (content(8883).ContentInventoryEntryType.PLAYED_GAME !== content_type) {
        if (content(8883).ContentInventoryEntryType.CUSTOM_STATUS === content_type) {
          const obj2 = { content, renderForScreenshot: flag, visible: flag2 };
          const tmp4 = jsx;
          const tmp6 = CustomStatusEntryRowDefault;
          if (flag2 == null) {
            flag2 = false;
          }
          return tmp4(tmp6, obj2);
        } else {
          return null;
        }
      }
    }
    return jsx(GamingLikeEntryRowDefault, { content, renderForScreenshot: flag });
  }
};
