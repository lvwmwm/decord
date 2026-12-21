// Module ID: 17579
// Function ID: 17580
// Name: QuestAccessSuspendedBottomSheet
// Dependencies: [19, 21, 5736, 17578, 12945, 10889, 1114, 5841, 2]
// Exports: default

// Module 17579 (QuestAccessSuspendedBottomSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import openQuestAccessSuspendedBottomSheet from "openQuestAccessSuspendedBottomSheet" /* 17578 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let tmp2;
const openAccountStanding = tmp2(12945);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/quests/native/QuestAccessSuspendedBottomSheet.tsx");

export default function QuestAccessSuspendedBottomSheet(onClose) {
  let closure_2;
  let intl3;
  onClose = onClose.onClose;
  const onNavigateAway = onClose.onNavigateAway;
  dependencyMap = react.useRef(false);
  const items = [onClose];
  const effect = react.useEffect(() => {
    let ref;
    return () => {
      if (!ref.current) {
        if (onClose != null) {
          tmp();
        }
      }
    };
  }, items);
  const items1 = [onNavigateAway];
  const callback = react.useCallback(() => {
    closure_2.current = true;
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(openQuestAccessSuspendedBottomSheet.ACTION_SHEET_KEY);
    if (onNavigateAway != null) {
      onNavigateAway();
    }
    const tmp2Result = openAccountStanding;
    tmp2Result.openAccountStanding();
  }, items1);
  const PromoSheet = onClose(10889).PromoSheet;
  const intl = onClose(1114).intl;
  const intl2 = onClose(1114).intl;
  ({ grow: true, size: "lg", variant: "primary", text: intl3.string(onClose(1114).t.hvVgAZ), onPress: callback });
  const Button = onClose(5841).Button;
  intl3 = onClose(1114).intl;
  return <PromoSheet title={intl.string(onClose(1114).t.WfwodX)} description={intl2.string(onClose(1114).t.I27WXW)} actions={null} />;
};
