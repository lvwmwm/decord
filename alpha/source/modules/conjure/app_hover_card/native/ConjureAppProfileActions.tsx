// Module ID: 12605
// Function ID: 12606
// Name: ConjureAppProfileActions
// Dependencies: [19, 17, 21, 5327, 575, 12606, 5720, 9835, 5869, 1114, 10971, 12607, 4462, 12627, 12628, 2]
// Exports: default

// Module 12605 (ConjureAppProfileActions)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10971 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 12607 */;
import openConjureSharedProjectRemixSheetDefault from "openConjureSharedProjectRemixSheet" /* 12627 */;
import openConjureMakeYourOwnDefault from "openConjureMakeYourOwn" /* 12628 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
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
  let Button4;
  let editProject;
  let intl;
  let intl3;
  let intl4;
  let items;
  let items1;
  let linkRemix;
  let obj10;
  let obj12;
  let obj5;
  let obj7;
  let remixProject;
  ({ guildId: require, linkRemix, onClose: importDefault } = arg0);
  let ownerProject;
  ({ remixProject, editProject } = arg0);
  const tmp = closure_7();
  const tmp4 = require("useConjureAppProfileActions")(remixProject, editProject, linkRemix);
  ownerProject = tmp4.ownerProject;
  const copyProject = tmp4.copyProject;
  const copyTicket = tmp4.copyTicket;
  let obj = require("ConjureGuildExperiment");
  const hasConjureGuild = obj.useHasConjureGuild(ConjureAppProfileActions_str, { autoTrackExposure: false });
  let tmp8Result = null;
  const obj2 = require("ConjureMobileExperiment");
  if (obj2.useIsConjureMobileEnabled(hasConjureGuild, ConjureAppProfileActions_str)) {
    let obj8;
    const tmp8 = closure_5;
    if (null != ownerProject) {
      const obj3 = { style: tmp.actions, children: items };
      const obj4 = { style: tmp.action, children: copyTicket(Button3, obj5) };
      obj5 = {
        variant: "primary",
        size: "md",
        grow: true,
        text: intl3.string(require("intl").t.bt75uw),
        onPress() {
              importDefault();
              openConjureHomeScreenDefault(ownerProject.id, { entryPoint: "app_channel" });
            }
      };
      Button3 = tmp5(tmp3[8]).Button;
      intl3 = tmp5(tmp3[9]).intl;
      items = [copyTicket(copyProject, obj4), ];
      const obj6 = { style: tmp.action, children: copyTicket(Button4, obj7) };
      obj7 = {
        variant: "secondary",
        size: "md",
        grow: true,
        text: intl4.string(require("intl").t.RDE0Sc),
        onPress() {
              importDefault();
              const obj = { projectId: ownerProject.id };
              openConjureShareSheetDefault(obj);
            }
      };
      Button4 = tmp5(tmp3[8]).Button;
      intl4 = tmp5(tmp3[9]).intl;
      items[1] = copyTicket(copyProject, obj6);
      obj8 = obj3;
    } else {
      let ORN9V2;
      obj8 = { style: tmp.actions, children: items1 };
      let tmp11 = null;
      if (null != copyProject) {
        const obj9 = { style: tmp.action, children: copyTicket(Button, obj10) };
        obj10 = {
          variant: "primary",
          size: "md",
          grow: true,
          text: intl.string(require("module_4462").XWgAfc),
          onPress() {
                  importDefault();
                  openConjureSharedProjectRemixSheetDefault(copyProject, require, copyTicket);
                }
        };
        Button = tmp5(tmp3[8]).Button;
        intl = tmp5(tmp3[9]).intl;
        tmp11 = copyTicket(tmp9, obj9);
      }
      items1 = [tmp11, ];
      const obj11 = { style: tmp.action, children: copyTicket(Button2, obj12) };
      Button2 = tmp5(tmp3[8]).Button;
      const intl2 = tmp5(tmp3[9]).intl;
      const string = intl2.string;
      if (null != linkRemix) {
        ORN9V2 = tmp2(tmp3[12])["wjP/aC"];
      } else {
        ORN9V2 = tmp2(tmp3[12]).ORN9V2;
      }
      obj12 = {
        variant: "secondary",
        size: "md",
        grow: true,
        text: string(ORN9V2),
        onPress() {
              importDefault();
              openConjureMakeYourOwnDefault(require);
            }
      };
      items1[1] = copyTicket(copyProject, obj11);
    }
    tmp8Result = tmp8(tmp9, obj8);
  }
  return tmp8Result;
};
