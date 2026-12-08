// Module ID: 12325
// Function ID: 12326
// Name: OverflowMenuComponentActionSheet
// Dependencies: [19, 21, 6121, 8616, 5620, 12326, 7655, 6894, 12327, 2122, 2]
// Exports: default

// Module 12325 (OverflowMenuComponentActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import TableRowGroup2 from "TableRowGroup" /* 6894 */;
import ComponentStateContext from "ComponentStateContext" /* 8616 */;
import renderComponents from "renderComponents" /* 12327 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

function OverflowMenuSheetContent(component) {
  let hasIcons;
  component = component.component;
  const getOverflowMenuComponentActionSheetKey = component(6121).getOverflowMenuComponentActionSheetKey;
  const tmp = component(6121);
  let obj = component(8616);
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
  let obj2 = component(12326);
  const isComponentTreeLoading = obj2.useIsComponentTreeLoading(memo, callback);
  const groups1 = component.groups;
  const ActionSheet = component(7655).ActionSheet;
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
