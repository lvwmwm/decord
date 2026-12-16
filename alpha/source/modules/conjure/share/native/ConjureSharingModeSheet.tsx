// Module ID: 14013
// Function ID: 14014
// Name: ConjureSharingModeSheet
// Dependencies: [19, 21, 6890, 6036, 9304, 5740, 7779, 7722, 1114, 4451, 7016, 7019, 6939, 2]
// Exports: default

// Module 14013 (ConjureSharingModeSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import LinkIcon from "LinkIcon" /* 6036 */;
import LockIcon from "LockIcon" /* 6890 */;
import TableRadioRow2 from "TableRadioRow" /* 7019 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7722 */;
import ActionSheet2 from "ActionSheet" /* 7779 */;
import GlobeEarthIcon from "GlobeEarthIcon" /* 9304 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const ConjureSharingModeSheet_str = "ConjureSharingModeSheet";
let obj = { collaborators: LockIcon.LockIcon, link: LinkIcon.LinkIcon, public: GlobeEarthIcon.GlobeEarthIcon };
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureSharingModeSheet.tsx");

export default function ConjureSharingModeSheet(onChange) {
  let TableRadioGroup;
  let obj2;
  let options;
  let value;
  ({ options, value } = onChange);
  require = value;
  onChange = onChange.onChange;
  let title = onChange.title;
  const items = [onChange, value];
  const callback = react.useCallback((arg0) => {
    obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(ConjureSharingModeSheet_str);
    if (arg0 !== require) {
      onChange(arg0);
    }
  }, items);
  const ActionSheet = ActionSheet2.ActionSheet;
  const BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  if (title == null) {
    const intl = tmp3(1114).intl;
    title = intl.string(onChange(4451).SOmT0e);
  }
  obj = { header: tmp2(BottomSheetTitleHeader, { title }), children: tmp2(TableRadioGroup, obj2) };
  TableRadioGroup = tmp3(7016).TableRadioGroup;
  obj2 = {
    value,
    onChange: callback,
    hasIcons: true,
    children: options.map((value) => {
      obj = { value: value.value, icon: null, label: null, subLabel: null };
      const TableRadioRow = TableRadioRow2.TableRadioRow;
      ({ label: obj.label, description: obj.subLabel } = value);
      return <TableRadioRow key={arg0.value} value={arg0.value} icon={null} label={null} subLabel={null} />;
    })
  };
  return jsx(ActionSheet, obj);
};
export const CONJURE_SHARING_MODE_SHEET_KEY = "ConjureSharingModeSheet";
