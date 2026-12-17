// Module ID: 19647
// Function ID: 19648
// Name: ConjureAppBuildProgressNotice
// Dependencies: [19, 17, 21, 5315, 575, 19460, 8183, 5846, 8186, 7026, 1114, 4454, 2]
// Exports: default

// Module 19647 (ConjureAppBuildProgressNotice)
import nativeDefault from "native" /* 575 */;
import _modDef4454 from "module_4454" /* 4454 */;
import conjureAppBuildProgress2 from "conjureAppBuildProgress" /* 19460 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
({ ActivityIndicator: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { pill: obj2, label: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_7 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/app_build_request/native/ConjureAppBuildProgressNotice.tsx");

export default function ConjureAppBuildProgressNotice(projectId) {
  let intl;
  let items;
  projectId = projectId.projectId;
  const tmp = closure_7();
  let obj = projectId(19460);
  const conjureAppBuildProgress = obj.useConjureAppBuildProgress(projectId);
  if (null == conjureAppBuildProgress) {
    return null;
  } else {
    let tmp6;
    const tmp2Result = projectId(19460);
    const result = tmp2Result.formatConjureAppBuildProgress(conjureAppBuildProgress);
    if ("publish_failed" === conjureAppBuildProgress.phase) {
      const obj2 = { type: "warning", role: "alert", message: result };
      tmp6 = closure_5(tmp2(8183).InlineNotice, obj2);
    } else {
      const obj3 = { style: tmp.pill, accessibilityLiveRegion: "polite", children: items };
      items = [closure_5(closure_3, { size: "small" }), , ];
      const obj4 = { variant: "body-sm/medium", color: "text-default", style: tmp.label, children: result };
      items[1] = closure_5(projectId(5846).Text, obj4);
      const obj5 = {
        variant: "tertiary",
        size: "sm",
        icon: closure_5(projectId(7026).XSmallIcon, { size: "sm" }),
        accessibilityLabel: intl.string(_modDef4454.KQUuAZ),
        onPress() {
              const obj = conjureAppBuildProgress2;
              return obj.dismissConjureAppBuildProgress(projectId);
            }
      };
      const IconButton = tmp2(8186).IconButton;
      intl = tmp2(1114).intl;
      items[2] = closure_5(IconButton, obj5);
      tmp6 = closure_6(closure_4, obj3);
    }
    return tmp6;
  }
};
