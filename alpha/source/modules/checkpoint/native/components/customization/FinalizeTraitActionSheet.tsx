// Module ID: 12937
// Function ID: 12938
// Name: FinalizeTraitActionSheet
// Dependencies: [21, 7708, 7651, 1113, 3599, 6945, 5671, 6541, 6948, 2]
// Exports: default

// Module 12937 (FinalizeTraitActionSheet)
import Fragment from "Fragment" /* 21 */;
import _modDef3599 from "module_3599" /* 3599 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/customization/FinalizeTraitActionSheet.tsx");

export default function FinalizeTraitActionSheet(onSelectOption) {
  let intl;
  let intl2;
  let prop;
  onSelectOption = onSelectOption.onSelectOption;
  const selectedOption = onSelectOption.selectedOption;
  const ActionSheet = onSelectOption(7708).ActionSheet;
  let obj2 = { title: intl.string(_modDef3599.Zl5vPW) };
  const BottomSheetTitleHeader = onSelectOption(7651).BottomSheetTitleHeader;
  intl = onSelectOption(1113).intl;
  ({
    hasIcons: false,
    accessibilityLabel: intl2.string(_modDef3599.Zl5vPW),
    defaultValue: selectedOption,
    onChange(arg0) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
      onSelectOption(arg0);
    },
    children: prop.map((value) => {
      const TableRadioRow = onSelectOption(dependencyMap[8]).TableRadioRow;
      const obj2 = onSelectOption(dependencyMap[7]);
      return <TableRadioRow key={arg0} value={arg0} label={obj2.getCustomizationOptionName(arg0)} />;
    })
  });
  const TableRadioGroup = onSelectOption(6945).TableRadioGroup;
  intl2 = onSelectOption(1113).intl;
  prop = onSelectOption(6541).FINALIZE_MORE_OPTIONS;
  return <ActionSheet startExpanded header={null}>{null}</ActionSheet>;
};
