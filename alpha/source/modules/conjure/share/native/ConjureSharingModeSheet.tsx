// Module ID: 11135
// Function ID: 11136
// Name: ConjureSharingModeSheet
// Dependencies: [19, 21, 6985, 6130, 9418, 5834, 7876, 7817, 1114, 4499, 7111, 7114, 7034, 2]
// Exports: default

// Module 11135 (ConjureSharingModeSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import LinkIcon from "LinkIcon" /* 6130 */;
import LockIcon from "LockIcon" /* 6985 */;
import TableRadioRow2 from "TableRadioRow" /* 7114 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7817 */;
import ActionSheet2 from "ActionSheet" /* 7876 */;
import GlobeEarthIcon from "GlobeEarthIcon" /* 9418 */;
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
    title = intl.string(onChange(4499).SOmT0e);
  }
  obj = { header: tmp2(BottomSheetTitleHeader, { title }), children: tmp2(TableRadioGroup, obj2) };
  TableRadioGroup = tmp3(7111).TableRadioGroup;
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
