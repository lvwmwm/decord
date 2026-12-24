// Module ID: 13417
// Function ID: 13418
// Name: FinalizeTraitActionSheet
// Dependencies: [21, 7874, 7815, 1114, 3713, 7109, 5832, 6704, 7112, 2]
// Exports: default

// Module 13417 (FinalizeTraitActionSheet)
import Fragment from "Fragment" /* 21 */;
import _modDef3713 from "module_3713" /* 3713 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/customization/FinalizeTraitActionSheet.tsx");

export default function FinalizeTraitActionSheet(onSelectOption) {
  let intl;
  let intl2;
  let prop;
  onSelectOption = onSelectOption.onSelectOption;
  const selectedOption = onSelectOption.selectedOption;
  const ActionSheet = onSelectOption(7874).ActionSheet;
  let obj2 = { title: intl.string(_modDef3713.Zl5vPW) };
  const BottomSheetTitleHeader = onSelectOption(7815).BottomSheetTitleHeader;
  intl = onSelectOption(1114).intl;
  ({
    hasIcons: false,
    accessibilityLabel: intl2.string(_modDef3713.Zl5vPW),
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
  const TableRadioGroup = onSelectOption(7109).TableRadioGroup;
  intl2 = onSelectOption(1114).intl;
  prop = onSelectOption(6704).FINALIZE_MORE_OPTIONS;
  return <ActionSheet startExpanded header={null}>{null}</ActionSheet>;
};
