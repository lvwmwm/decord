// Module ID: 11142
// Function ID: 11143
// Name: ConjureManagedCopyStatus
// Dependencies: [19, 21, 11137, 11143, 5924, 575, 5925, 1114, 4499, 2]
// Exports: default

// Module 11142 (ConjureManagedCopyStatus)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5925 */;
import useConjureManagedCopy from "useConjureManagedCopy" /* 11137 */;
import conjureManagedCopyStatusText from "conjureManagedCopyStatusText" /* 11143 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const useConjureManagedCopyDefault = useConjureManagedCopy;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureManagedCopyStatus.tsx");

export default function ConjureManagedCopyStatus(projectId) {
  let intl;
  let items;
  let lastSync;
  let manualPublish;
  projectId = projectId.projectId;
  const tmp3 = useConjureManagedCopyDefault(projectId);
  const obj = useConjureManagedCopy;
  const conjureCopyLastSync = obj.useConjureCopyLastSync(projectId);
  ({ lastSync, manualPublish } = conjureCopyLastSync);
  if (null == tmp3) {
    return null;
  } else {
    let conjureCopySyncLineResult;
    const updatesPaused = tmp3.updatesPaused;
    let tmp7 = updatesPaused;
    const conjureCopySourceLine = conjureManagedCopyStatusText.conjureCopySourceLine;
    conjureManagedCopyStatusText;
    if (!updatesPaused) {
      tmp7 = manualPublish;
    }
    const result = conjureCopySourceLine(tmp3, tmp7);
    if (!manualPublish) {
      const tmp4Result2 = conjureManagedCopyStatusText;
      conjureCopySyncLineResult = tmp4Result2.conjureCopySyncLine(lastSync, updatesPaused, tmp6);
    } else {
      conjureCopySyncLineResult = null;
    }
    const obj2 = { spacing: nativeDefault.space.PX_4, children: items };
    const Stack = tmp4(5924).Stack;
    const obj3 = { variant: "body-md/medium", color: "text-default", children: intl.string(_modDef4499["+QBNDE"]) };
    const Text = tmp4(5925).Text;
    intl = tmp4(1114).intl;
    items = [_false(Text, obj3), , ];
    const obj4 = { variant: "body-sm/normal", color: "text-subtle", children: result };
    items[1] = _false(Text_Text.Text, obj4);
    let tmp11Result = null;
    const tmp10 = React3;
    const tmp11 = _false;
    if (null != conjureCopySyncLineResult) {
      let str;
      const Text2 = tmp4(5925).Text;
      if (updatesPaused) {
        str = "text-muted";
      } else {
        let status;
        if (lastSync != null) {
          status = lastSync.status;
        }
        str = "text-feedback-critical";
      }
      const obj5 = { variant: "body-sm/normal", color: str, children: conjureCopySyncLineResult };
      tmp11Result = tmp11(Text2, obj5);
    }
    items[2] = tmp11Result;
    return tmp10(Stack, obj2);
  }
};
