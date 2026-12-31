// Module ID: 13066
// Function ID: 13067
// Name: ConjureAppProfileActions
// Dependencies: [19, 17, 21, 5398, 575, 13067, 5791, 9925, 5940, 11170, 1114, 11045, 13068, 4499, 13081, 2]
// Exports: default

// Module 13066 (ConjureAppProfileActions)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11045 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 13068 */;
import openConjureSharedProjectRemixSheetDefault from "openConjureSharedProjectRemixSheet" /* 13081 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const ConjureAppProfileActions_str = "ConjureAppProfileActions";
let createStyles = createStyles_mod;
let obj = { actions: obj2, action: obj3 };
obj2 = { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -nativeDefault.space.PX_4, rowGap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexGrow: 1, minWidth: "50%", maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_4 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileActions.tsx");

export default function ConjureAppProfileActions(arg0) {
  let Button;
  let Button2;
  let Button3;
  let editProject;
  let intl;
  let intl2;
  let intl3;
  let items;
  let linkRemix;
  let obj10;
  let obj5;
  let obj7;
  let obj9;
  let remixProject;
  ({ guildId: require, onClose: importDefault } = arg0);
  let ownerProject;
  ({ remixProject, editProject, linkRemix } = arg0);
  const tmp = closure_7();
  const tmp4 = require("useConjureAppProfileActions")(remixProject, editProject, linkRemix);
  ownerProject = tmp4.ownerProject;
  const copyProject = tmp4.copyProject;
  const copyTicket = tmp4.copyTicket;
  let obj = require("ConjureGuildExperiment");
  const hasConjureGuild = obj.useHasConjureGuild(ConjureAppProfileActions_str, { autoTrackExposure: false });
  let tmp7 = null;
  const obj2 = require("ConjureMobileExperiment");
  const tmp2 = importDefault;
  if (obj2.useIsConjureMobileEnabled(hasConjureGuild, ConjureAppProfileActions_str)) {
    let tmp10;
    if (null != ownerProject) {
      const obj3 = { style: tmp.actions, children: items };
      const obj4 = { style: tmp.action, children: copyTicket(Button2, obj5) };
      obj5 = {
        variant: "secondary",
        size: "md",
        grow: true,
        icon: copyTicket(require("MagicWandIcon").MagicWandIcon, { size: "xs" }),
        text: intl2.string(require("intl").t.bt75uw),
        onPress() {
              importDefault();
              openConjureHomeScreenDefault(ownerProject.id, { entryPoint: "app_channel" });
            }
      };
      Button2 = tmp5(tmp3[8]).Button;
      intl2 = tmp5(tmp3[10]).intl;
      items = [copyTicket(copyProject, obj4), ];
      const obj6 = { style: tmp.action, children: copyTicket(Button3, obj7) };
      obj7 = {
        variant: "secondary",
        size: "md",
        grow: true,
        text: intl3.string(require("intl").t.RDE0Sc),
        onPress() {
              importDefault();
              const obj = { projectId: ownerProject.id };
              openConjureShareSheetDefault(obj);
            }
      };
      Button3 = tmp5(tmp3[8]).Button;
      intl3 = tmp5(tmp3[10]).intl;
      items[1] = copyTicket(copyProject, obj6);
      tmp10 = closure_5(copyProject, obj3);
    } else {
      tmp10 = null;
      if (null != copyProject) {
        const obj8 = { style: tmp.actions, children: copyTicket(copyProject, obj9) };
        obj9 = { style: tmp.action, children: copyTicket(Button, obj10) };
        obj10 = {
          variant: "primary",
          size: "md",
          grow: true,
          text: intl.string(tmp2(ownerProject[13]).XWgAfc),
          onPress() {
                  importDefault();
                  openConjureSharedProjectRemixSheetDefault(copyProject, require, copyTicket);
                }
        };
        Button = tmp5(tmp3[8]).Button;
        intl = tmp5(tmp3[10]).intl;
        tmp10 = copyTicket(copyProject, obj8);
      }
    }
    tmp7 = tmp10;
  }
  return tmp7;
};
