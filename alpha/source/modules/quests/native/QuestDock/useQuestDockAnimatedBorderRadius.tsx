// Module ID: 17767
// Function ID: 17768
// Name: useQuestDockAnimatedBorderRadius
// Dependencies: [19, 1662, 17669, 2]
// Exports: default

// Module 17767 (useQuestDockAnimatedBorderRadius)
import _mod1662 from "module_1662" /* 1662 */;
import QuestDockExternalCoordinationContext from "QuestDockExternalCoordinationContext" /* 17669 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const CLAMP = _mod1662.Extrapolation.CLAMP;
let closure_4 = { code: "(function useQuestDockAnimatedBorderRadiusTsx1(){let[interpolate,questDockOffset,minBorder,maxBorder,EXTRAPOLATION_CLAMP]=this.__closure;return interpolate(questDockOffset.get(),[0,50],[minBorder,maxBorder],EXTRAPOLATION_CLAMP);})" };
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/useQuestDockAnimatedBorderRadius.tsx");

export default function useQuestDockAnimatedBorderRadius(arg0) {
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const questDockOffset = react.useContext(QuestDockExternalCoordinationContext.QuestDockExternalCoordinationContext).questDockOffset;
  let items = [closure_4, , , , , ];
  const useDerivedValue = _mod1662.useDerivedValue;
  _mod1662;
  items[1] = _mod1662.interpolate;
  items[2] = questDockOffset;
  items[3] = num;
  items[4] = arg0;
  items[5] = CLAMP;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7] = items;
  function useQuestDockAnimatedBorderRadiusTsx1() {
    const items = [c2, c3];
    return _undefined(_undefined2.get(), [0, 50], items, c4);
  }
  const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7];
  useQuestDockAnimatedBorderRadiusTsx1.__closure = items1;
  useQuestDockAnimatedBorderRadiusTsx1.__workletHash = 7393673894228;
  useQuestDockAnimatedBorderRadiusTsx1.__initData = tmp2;
  return useDerivedValue(useQuestDockAnimatedBorderRadiusTsx1);
};
