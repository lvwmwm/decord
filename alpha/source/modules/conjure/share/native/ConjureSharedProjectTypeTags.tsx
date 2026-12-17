// Module ID: 12552
// Function ID: 12553
// Name: ConjureSharedProjectTypeTags
// Dependencies: [19, 17, 21, 6916, 12553, 10775, 12285, 10984, 5315, 575, 5846, 12014, 2]
// Exports: default

// Module 12552 (ConjureSharedProjectTypeTags)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5846 */;
import AppsIcon from "AppsIcon" /* 6916 */;
import UserCircleIcon from "UserCircleIcon" /* 10775 */;
import ShieldIcon from "ShieldIcon" /* 10984 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12014 */;
import RobotIcon from "RobotIcon" /* 12285 */;
import WindowTopIcon from "WindowTopIcon" /* 12553 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { app: AppsIcon.AppsIcon, overlay: WindowTopIcon.WindowTopIcon, profile_widget: UserCircleIcon.UserCircleIcon, bot: RobotIcon.RobotIcon, automod: ShieldIcon.ShieldIcon };
let createStyles = createStyles_mod;
let obj2 = { tags: obj3, tag: obj4 };
obj3 = { flexDirection: "row", flexShrink: 0, gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_4 / 2, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.sm - 2, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_7 = createStyles(obj2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureSharedProjectTypeTags.tsx");

export default function ConjureSharedProjectTypeTags(types) {
  types = types.types;
  const tmp = closure_7();
  const tag = tmp;
  let tmp2 = null;
  if (0 !== types.length) {
    obj = {
      style: tmp.tags,
      children: types.map((item) => {
          let items;
          let obj4;
          obj = { style: tag.tag, children: items };
          items = [, ];
          const obj2 = { size: "xxs", color: nativeDefault.colors.TEXT_DEFAULT };
          items[0] = React3(obj[item], obj2);
          const obj3 = { variant: "body-xs/medium", color: "text-default", children: obj4.conjureSharedProjectTypeLabel(item) };
          const Text = Text_Text.Text;
          obj4 = conjureSharedProjectSurfaces;
          items[1] = React3(Text, obj3);
          return hasOwnProperty(View, obj, item);
        })
    };
    tmp2 = closure_4(View, obj);
  }
  return tmp2;
};
