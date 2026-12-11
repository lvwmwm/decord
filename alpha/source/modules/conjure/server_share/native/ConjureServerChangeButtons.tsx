// Module ID: 19408
// Function ID: 19409
// Name: ConjureServerChangeButtons
// Dependencies: [19, 21, 19409, 5761, 5776, 19410, 19413, 5762, 2]
// Exports: default

// Module 19408 (ConjureServerChangeButtons)
import openConjureMakePersonalAlertDefault from "openConjureMakePersonalAlert" /* 19410 */;
import showConjureProjectServerSheetDefault from "showConjureProjectServerSheet" /* 19413 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/server_share/native/ConjureServerChangeButtons.tsx");

export default function ConjureServerChangeButtons(projectId) {
  let action;
  let c2;
  let change;
  let current;
  let onReply;
  let tmp6Result;
  projectId = projectId.projectId;
  ({ change, current, onReply } = projectId);
  dependencyMap = undefined;
  action = undefined;
  const tmp = dependencyMap;
  const iter = onReply(19409)(projectId, change);
  ({ project: c2, action } = iter);
  let done = iter.done;
  const keep_label = change.keep_label;
  let latest = current;
  const note = iter.note;
  if (!current) {
    latest = iter.latest;
  }
  let tmp2 = latest;
  if (tmp2) {
    tmp2 = null != action;
  }
  if (done == null) {
    let tmp4 = null;
    if (latest) {
      tmp4 = note;
    }
    done = tmp4;
  }
  if (null != done) {
    let tmp8 = null;
    const Stack = projectId(5761).Stack;
    const tmp6 = keep_label;
    if (tmp2) {
      let obj = {
        text: null,
        variant: "primary",
        disabled: null,
        onPress() {
              if (null != c2) {
                let kind;
                if (action != null) {
                  kind = action.kind;
                }
                if ("remove_from_server" === kind) {
                  const obj2 = { project: tmp };
                  openConjureMakePersonalAlertDefault(obj2);
                } else {
                  const obj = { projectId };
                  showConjureProjectServerSheetDefault(obj);
                }
              }
            }
      };
      ({ label: obj.text, disabled: obj.disabled } = action);
      tmp8 = action(tmp7(5776).Button, obj);
    }
    const items = [tmp8, , ];
    let tmp10 = null;
    if (current) {
      tmp10 = null;
      if (tmp2) {
        tmp10 = null;
        if (null != keep_label) {
          tmp10 = null;
          if (null != onReply) {
            let obj2 = {
              text: keep_label,
              variant: "secondary",
              onPress() {
                          return onReply(keep_label);
                        }
            };
            tmp10 = action(tmp7(5776).Button, obj2);
          }
        }
      }
    }
    items[1] = tmp10;
    let tmp12 = null;
    if (null != done) {
      const obj3 = { variant: "body-sm/normal", color: "text-muted", children: done };
      tmp12 = action(tmp7(5762).Text, obj3);
    }
    const obj4 = { direction: "vertical", spacing: 8, children: items };
    items[2] = tmp12;
    tmp6Result = tmp6(Stack, obj4);
  } else {
    tmp6Result = null;
  }
  return tmp6Result;
};
