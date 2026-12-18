// Module ID: 15617
// Function ID: 15618
// Name: ShareFlow
// Dependencies: [19, 21, 6814, 15618, 15619, 15620, 2]
// Exports: default

// Module 15617 (ShareFlow)
import Fragment from "Fragment" /* 21 */;
import reactDefault from "react" /* 6814 */;
import MobileShareSheetAttachmentEditingExperimentDefault from "MobileShareSheetAttachmentEditingExperiment" /* 15618 */;
import ShareNavigatorDefault from "ShareNavigator" /* 15619 */;
import ShareScreenDefault from "ShareScreen" /* 15620 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/share/native/ShareFlow.tsx");

export default function ShareFlow(appEntryKey) {
  importDefault = appEntryKey;
  const tmp3 = reactDefault(() => {
    let enabled = appEntryKey.sharedContent.attachments.length > 0;
    if (enabled) {
      const obj = MobileShareSheetAttachmentEditingExperimentDefault;
      enabled = obj.getConfig({ location: "ShareFlow" }).enabled;
    }
    return enabled;
  });
  if (tmp3) {
    let tmp6;
    if ("share" === appEntryKey.appEntryKey) {
      ShareNavigatorDefault;
      const merged = Object.assign(appEntryKey);
      tmp6 = <tmpResult appEntryKey={arg0.appEntryKey} />;
    }
    return tmp6;
  }
  ShareScreenDefault;
  const merged1 = Object.assign(appEntryKey);
  tmp6 = <tmpResult2 attachmentEditingEnabled={tmp3} />;
};
