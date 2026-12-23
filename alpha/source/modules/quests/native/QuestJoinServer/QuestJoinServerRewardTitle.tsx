// Module ID: 17738
// Function ID: 17739
// Name: QuestJoinServerRewardTitle
// Dependencies: [32, 19, 17, 1392, 21, 5398, 575, 5925, 504, 5946, 10049, 8957, 1114, 2]
// Exports: default

// Module 17738 (QuestJoinServerRewardTitle)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5925 */;
import useFontScale from "useFontScale" /* 5946 */;
import OrbsIcon from "OrbsIcon" /* 8957 */;
import QuestRewardUtils from "QuestRewardUtils" /* 10049 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
function FittedRewardName(name) {
  let closure_1;
  let first;
  let items;
  let items1;
  let maxLines;
  let obj;
  let uppercase1;
  let variant;
  name = name.name;
  first = undefined;
  closure_1 = undefined;
  maxLines = undefined;
  let tmp = closure_9(name.width);
  [first, closure_1] = react.useState(0);
  if (0 === first) {
    obj = { variant: "display-sm", maxLines: 2, uppercase: true };
  } else {
    obj = 1 === first ? { variant: "heading-lg/semibold", maxLines: 3, uppercase: false } : { variant: "heading-md/semibold", maxLines: 3, uppercase: false };
  }
  ({ variant, maxLines } = obj);
  let uppercase = obj.uppercase;
  const obj3 = { variant, color: "text-strong", style: uppercase1, lineClamp: maxLines, accessibilityLabel: name, accessibilityRole: "header", children: name };
  uppercase1 = undefined;
  const obj2 = { style: tmp.container, children: items };
  const Text = Text_Text.Text;
  const tmp4 = metroImportAll;
  const tmp5 = View;
  if (uppercase) {
    uppercase1 = tmp.uppercase;
  }
  items = [metroImportDefault(Text, obj3), ];
  let tmp6Result = first < 2;
  if (tmp6Result) {
    const obj4 = {
      variant,
      color: "text-strong",
      style: items1,
      onTextLayout: function measure(nativeEvent) {
          const tmp = nativeEvent.nativeEvent.lines.length > maxLines && first < 2;
          if (tmp) {
            closure_1(first + 1);
          }
        },
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: name
    };
    items1 = [tmp.measure, ];
    const Text2 = Text_Text.Text;
    if (uppercase) {
      uppercase = tmp.uppercase;
    }
    items1[1] = uppercase;
    tmp6Result = tmp6(Text2, obj4);
  }
  items[1] = tmp6Result;
  return tmp4(tmp5, obj2);
}
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles((width) => {
  const obj = { title: { flexShrink: 1 }, container: { width }, uppercase: { textTransform: "uppercase" }, orbs: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, orbIconWrapper: { paddingBottom: nativeDefault.space.PX_4 }, orbIcon: size, measure: { position: "absolute", width, opacity: 0, pointerEvents: "none" } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 });
  ({ paddingBottom: nativeDefault.space.PX_4 });
  size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerRewardTitle.tsx");

export default function QuestJoinServerRewardTitle(arg0) {
  let currentUser;
  let formatNumber;
  let items1;
  let num;
  let obj7;
  let quest;
  let tmp14Result;
  let width;
  ({ quest, width } = arg0);
  const tmp = closure_9(width);
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = useFontScale;
  const fontScale = obj2.useFontScale();
  const obj3 = QuestRewardUtils;
  const defaultRewardName = obj3.getDefaultRewardName(quest.config, stateFromStores);
  const obj4 = QuestRewardUtils;
  if (obj4.hasVirtualCurrencyReward(quest.config)) {
    const obj5 = { style: tmp.orbs, accessible: true, accessibilityLabel: defaultRewardName, accessibilityRole: "header", children: items1 };
    const obj6 = { style: tmp.orbIconWrapper, children: metroImportDefault(OrbsIcon.OrbsIcon, obj7) };
    obj7 = { size: "custom", color: "text-strong", style: tmp.orbIcon };
    items1 = [metroImportDefault(View, obj6), ];
    const obj8 = { variant: "display-sm", color: "text-strong", lineClamp: 1, style: tmp.title, children: formatNumber(num) };
    const Text = tmp2(5925).Text;
    const data = tmp2(1114).intl.data;
    formatNumber = data.formatNumber;
    const tmp2Result = QuestRewardUtils;
    num = tmp2Result.getQuestOrbRewardQuantityForUser(quest.config, stateFromStores);
    const tmp14 = metroImportAll;
    const tmp15 = View;
    const tmp16 = metroImportDefault;
    if (num == null) {
      num = 0;
    }
    items1[1] = tmp16(Text, obj8);
    tmp14Result = tmp14(tmp15, obj5);
  } else {
    const _HermesInternal = HermesInternal;
    const obj9 = { width, name: defaultRewardName };
    tmp14Result = metroImportDefault(FittedRewardName, obj9, "" + width + ":" + fontScale + ":" + defaultRewardName);
  }
  return tmp14Result;
};
