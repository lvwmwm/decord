// Module ID: 15334
// Function ID: 15335
// Name: ConjureSurfaceOrderSheet
// Dependencies: [19, 17, 21, 5398, 575, 5835, 15333, 7877, 1114, 4499, 5925, 5926, 8012, 6962, 6997, 8274, 15335, 15337, 5940, 2]
// Exports: openConjureSurfaceOrderSheet

// Module 15334 (ConjureSurfaceOrderSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let importDefault;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
class ConjureSurfaceOrderSheet {
  constructor(project) {
    let Stack;
    let c3;
    let closure_1;
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items1;
    let items2;
    let obj3;
    let save;
    project = project.project;
    let orderedTargets;
    react = undefined;
    save = undefined;
    importDefault = closure_8();
    let obj = project(orderedTargets[6]);
    const conjureSurfaceOrderDraft = obj.useConjureSurfaceOrderDraft(project);
    orderedTargets = conjureSurfaceOrderDraft.orderedTargets;
    ({ move: c3, save } = conjureSurfaceOrderDraft);
    let items = [save];
    const callback = react.useCallback(() => {
      save();
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(ConjureSurfaceOrderSheet_str);
    }, items);
    let obj2 = { dismissAccessibilityLabel: intl.string(require("module_4499").OsD9T0), children: closure_6(Stack, obj3) };
    const ActionSheet = project(orderedTargets[7]).ActionSheet;
    intl = project(orderedTargets[8]).intl;
    obj3 = { spacing: require("native").space.PX_16, children: items2 };
    Stack = project(orderedTargets[10]).Stack;
    let obj4 = { spacing: require("native").space.PX_4, children: items1 };
    const Stack2 = project(orderedTargets[10]).Stack;
    let obj5 = { variant: "heading-lg/semibold", accessibilityRole: "header", children: intl2.string(require("module_4499")["i/26hH"]) };
    let Text = project(orderedTargets[11]).Text;
    intl2 = project(orderedTargets[8]).intl;
    items1 = [closure_5(Text, obj5), ];
    let obj6 = { variant: "body-sm/normal", color: "text-subtle", children: intl3.string(require("module_4499").M6fiPx) };
    const Text2 = project(orderedTargets[11]).Text;
    intl3 = project(orderedTargets[8]).intl;
    items1[1] = closure_5(Text2, obj6);
    items2 = [closure_6(Stack2, obj4), , ];
    let obj7 = {
      spacing: require("native").space.PX_8,
      children: orderedTargets.map((mode, index) => {
        let AppsIcon;
        let Text;
        let intl;
        let intl2;
        let intl3;
        let items;
        let items1;
        let items2;
        let obj8;
        project = index;
        const obj = project(orderedTargets[12]);
        const previewTargetKeyResult = obj.previewTargetKey(mode);
        const obj2 = project(orderedTargets[6]);
        const conjureInteractiveTargetLabel = obj2.getConjureInteractiveTargetLabel(mode, project.name);
        if ("bot" === mode.mode) {
          AppsIcon = tmp(tmp2[13]).ChatIcon;
        } else {
          AppsIcon = tmp(tmp2[14]).AppsIcon;
        }
        const obj3 = { style: closure_1.row, children: items };
        items = [, , ];
        const obj4 = { size: "sm", color: closure_1(orderedTargets[4]).colors.INTERACTIVE_ICON_DEFAULT };
        items[0] = closure_1_5(AppsIcon, obj4);
        const obj5 = { style: closure_1.labelGroup, children: items1 };
        items1 = [, ];
        const obj6 = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, style: closure_1.label, children: conjureInteractiveTargetLabel };
        items1[0] = closure_1_5(project(orderedTargets[11]).Text, obj6);
        let tmp8Result = null;
        if (0 === index) {
          const obj7 = { style: closure_1.primaryBadge, children: closure_1_5(Text, obj8) };
          obj8 = { variant: "body-xs/semibold", color: "text-subtle", children: intl.string(closure_1(orderedTargets[9]).yEPeK4) };
          Text = tmp(tmp2[11]).Text;
          intl = tmp(tmp2[8]).intl;
          tmp8Result = tmp8(tmp6, obj7);
        }
        items1[1] = tmp8Result;
        items[1] = closure_1_6(save, obj5);
        const obj9 = { style: closure_1.controls, children: items2 };
        const obj10 = {
          variant: "icon-only",
          size: "sm",
          icon: closure_1_5(project(orderedTargets[16]).ArrowSmallUpIcon, {}),
          accessibilityLabel: intl2.formatToPlainString(closure_1(orderedTargets[9]).H4l0Rc, { name: conjureInteractiveTargetLabel }),
          disabled: 0 === index,
          onPress() {
            return c3(index, index - 1);
          }
        };
        const IconButton = tmp(tmp2[15]).IconButton;
        intl2 = tmp(tmp2[8]).intl;
        items2 = [closure_1_5(IconButton, obj10), ];
        const obj11 = {
          variant: "icon-only",
          size: "sm",
          icon: closure_1_5(project(orderedTargets[17]).ArrowSmallDownIcon, {}),
          accessibilityLabel: intl3.formatToPlainString(closure_1(orderedTargets[9])["PD+a67"], { name: conjureInteractiveTargetLabel }),
          disabled: index === orderedTargets.length - 1,
          onPress() {
            return c3(index, index + 1);
          }
        };
        const IconButton2 = tmp(tmp2[15]).IconButton;
        intl3 = tmp(tmp2[8]).intl;
        items2[1] = closure_1_5(IconButton2, obj11);
        items[2] = closure_1_6(save, obj9);
        return closure_1_6(save, obj3, previewTargetKeyResult);
      })
    };
    const Stack3 = project(orderedTargets[10]).Stack;
    items2[1] = closure_5(Stack3, obj7);
    let obj8 = { variant: "primary", text: intl4.string(project(orderedTargets[8]).t["R3BPH+"]), disabled: orderedTargets.length < 2, onPress: callback };
    const Button = project(orderedTargets[18]).Button;
    intl4 = project(orderedTargets[8]).intl;
    items2[2] = closure_5(Button, obj8);
    return closure_5(ActionSheet, obj2);
  }
}
let react = react_mod;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const ConjureSurfaceOrderSheet_str = "ConjureSurfaceOrderSheet";
let createStyles = createStyles_mod;
let obj = { row: obj2, labelGroup: obj3, label: { flexShrink: 1 }, primaryBadge: obj4, controls: obj5 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const metroImportAll = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/rail/native/ConjureSurfaceOrderSheet.tsx");

export default ConjureSurfaceOrderSheet;
export const CONJURE_SURFACE_ORDER_SHEET_KEY = "ConjureSurfaceOrderSheet";
export function openConjureSurfaceOrderSheet(project) {
  let obj2;
  const obj = { key: ConjureSurfaceOrderSheet_str, content: hasOwnProperty(ConjureSurfaceOrderSheet, obj2) };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj2 = { project };
  ActionSheetActionCreators;
  showActionSheet(obj);
}
