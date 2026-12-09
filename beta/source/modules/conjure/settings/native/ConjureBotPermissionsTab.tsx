// Module ID: 18998
// Function ID: 18999
// Name: ConjureBotPermissionsTab
// Dependencies: [19, 17, 21, 5188, 575, 5710, 1113, 4340, 6893, 7656, 2]
// Exports: default

// Module 18998 (ConjureBotPermissionsTab)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4340 from "module_4340" /* 4340 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { container: obj2 };
obj2 = { gap: nativeDefault.space.PX_12 };
let closure_6 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureBotPermissionsTab.tsx");

export default function ConjureBotPermissionsTab(permissions) {
  let SbFbob;
  let Text3;
  let canChange;
  let failed;
  let intl2;
  let intl3;
  let items;
  let obj6;
  let serverName;
  let settings;
  let tmp3Result;
  let tmp9;
  permissions = permissions.permissions;
  ({ settings, canChange } = permissions);
  ({ changing: importDefault, setAllowed: dependencyMap } = permissions);
  ({ serverName, failed } = permissions);
  const tmp2 = View;
  let obj = { style: closure_6().container, children: items };
  const tmp3 = closure_4;
  const tmp4 = canChange;
  const tmp5 = dependencyMap;
  let tmp = closure_5;
  const Text = canChange(5710).Text;
  let intl = canChange(1113).intl;
  const formatToPlainString = intl.formatToPlainString;
  const tmp7 = _modDef4340;
  if (canChange) {
    SbFbob = tmp7.SbFbob;
    tmp9 = tmp6;
  } else {
    SbFbob = tmp7["4gdNQL"];
    tmp9 = tmp6;
  }
  items = [, , ];
  const obj2 = { variant: "body-sm/normal", color: "text-subtle", children: formatToPlainString(SbFbob, { server: serverName }) };
  items[0] = tmp3(Text, obj2);
  if (0 === settings.length) {
    const obj3 = { variant: "body-sm/normal", color: "text-muted", children: intl2.string(tmp9(4340)["5z/H7v"]) };
    const Text2 = tmp4(5710).Text;
    intl2 = tmp4(1113).intl;
    tmp3Result = tmp3(Text2, obj3);
  } else {
    const obj4 = {
      hasIcons: false,
      children: settings.map((label) => {
          let stringResult;
          const obj = { label: label.name, subLabel: null, value: null, disabled: null, onValueChange: null };
          const tmp = closure_1_4;
          if (label) {
            if (!label.held) {
              const intl = tmp2(tmp3[6]).intl;
              stringResult = intl.string(tmp2(tmp3[6]).t.nOtPMM);
            }
            obj.subLabel = stringResult;
            obj.value = label.allowed;
            let tmp11 = !tmp5;
            if (label) {
              tmp11 = !label.held;
            }
            if (!tmp11) {
              tmp11 = null != importDefault;
            }
            obj.disabled = tmp11;
            obj.onValueChange = function onValueChange(arg0) {
              return dependencyMap(label.permission, arg0);
            };
            return tmp(tmp4, obj, label.permission);
          }
          if (!label.allowed) {
            let stringResult1;
            if (label.everyoneHas) {
              const intl2 = tmp2(tmp3[6]).intl;
              stringResult1 = intl2.string(require("module_4340")["qJ/3eC"]);
            }
            stringResult = stringResult1;
          }
          let stringResult2;
          if (!label.requested) {
            const intl3 = tmp2(tmp3[6]).intl;
            stringResult2 = intl3.string(require("module_4340")["Y1cUP+"]);
          }
          stringResult1 = stringResult2;
        })
    };
    const TableRowGroup = tmp4(6893).TableRowGroup;
    tmp3Result = tmp3(TableRowGroup, obj4);
  }
  items[1] = tmp3Result;
  let tmp3Result2 = null;
  if (failed) {
    const obj5 = { accessibilityRole: "alert", children: tmp3(Text3, obj6) };
    obj6 = { variant: "body-sm/normal", color: "text-feedback-critical", children: intl3.string(tmp9(4340)["e/Ront"]) };
    Text3 = tmp4(5710).Text;
    intl3 = tmp4(1113).intl;
    tmp3Result2 = tmp3(tmp2, obj5);
  }
  items[2] = tmp3Result2;
  return tmp(tmp2, obj);
};
