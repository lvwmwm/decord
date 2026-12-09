// Module ID: 12361
// Function ID: 12362
// Name: OverflowMenuComponentActionSheet
// Dependencies: [19, 21, 6135, 8631, 5634, 12362, 7669, 6908, 12363, 2123, 2]
// Exports: default

// Module 12361 (OverflowMenuComponentActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import TableRowGroup2 from "TableRowGroup" /* 6908 */;
import ComponentStateContext from "ComponentStateContext" /* 8631 */;
import renderComponents from "renderComponents" /* 12363 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

function OverflowMenuSheetContent(component) {
  let hasIcons;
  component = component.component;
  const getOverflowMenuComponentActionSheetKey = component(6135).getOverflowMenuComponentActionSheetKey;
  const tmp = component(6135);
  let obj = component(8631);
  const overflowMenuComponentActionSheetKey = getOverflowMenuComponentActionSheetKey(obj.useComponentContainerId(), component.id);
  const groups = component.groups;
  dependencyMap = groups.some((components) => {
    components = components.components;
    return components.some((emoji) => null != emoji.emoji);
  });
  let items = [overflowMenuComponentActionSheetKey];
  const items1 = [component];
  const callback = react.useCallback((loading) => {
    if (!loading.loading) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(overflowMenuComponentActionSheetKey);
    }
  }, items);
  const memo = react.useMemo(() => {
    const items = [component];
    return items;
  }, items1);
  let obj2 = component(12362);
  const isComponentTreeLoading = obj2.useIsComponentTreeLoading(memo, callback);
  const groups1 = component.groups;
  const ActionSheet = component(7669).ActionSheet;
  return <ActionSheet>{groups1.map((label, index) => {
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    const components = label.components;
    const obj2 = renderComponents;
    return <TableRowGroup key={arg1} title={arg0.label} hasIcons={hasIcons}>{obj2.renderComponents(components.filter((type) => type.type === component(hasIcons[9]).ComponentType.MENU_ACTION_ITEM))}</TableRowGroup>;
  })}</ActionSheet>;
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/interaction_components/native/components/OverflowMenuComponentActionSheet.tsx");

export default function OverflowMenuComponentActionSheet(arg0) {
  let component;
  let containerProps;
  ({ component, containerProps } = arg0);
  const ComponentStateContextProvider = ComponentStateContext.ComponentStateContextProvider;
  const merged = Object.assign(containerProps);
  return <ComponentStateContextProvider><OverflowMenuSheetContent component={component} /></ComponentStateContextProvider>;
};
