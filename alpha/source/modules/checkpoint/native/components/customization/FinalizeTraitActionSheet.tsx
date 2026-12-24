// Module ID: 13427
// Function ID: 13428
// Name: FinalizeTraitActionSheet
// Dependencies: [21, 7876, 7817, 1114, 3715, 7111, 5834, 6706, 7114, 2]
// Exports: default

// Module 13427 (FinalizeTraitActionSheet)
import Fragment from "Fragment" /* 21 */;
import _modDef3715 from "module_3715" /* 3715 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/customization/FinalizeTraitActionSheet.tsx");

export default function FinalizeTraitActionSheet(onSelectOption) {
  let intl;
  let intl2;
  let prop;
  onSelectOption = onSelectOption.onSelectOption;
  const selectedOption = onSelectOption.selectedOption;
  const ActionSheet = onSelectOption(7876).ActionSheet;
  let obj2 = { title: intl.string(_modDef3715.Zl5vPW) };
  const BottomSheetTitleHeader = onSelectOption(7817).BottomSheetTitleHeader;
  intl = onSelectOption(1114).intl;
  ({
    hasIcons: false,
    accessibilityLabel: intl2.string(_modDef3715.Zl5vPW),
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
  const TableRadioGroup = onSelectOption(7111).TableRadioGroup;
  intl2 = onSelectOption(1114).intl;
  prop = onSelectOption(6706).FINALIZE_MORE_OPTIONS;
  return <ActionSheet startExpanded header={null}>{null}</ActionSheet>;
};
