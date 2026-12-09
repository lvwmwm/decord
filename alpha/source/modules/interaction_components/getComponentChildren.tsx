// Module ID: 6142
// Function ID: 6143
// Name: getComponentChildren
// Dependencies: [32, 2123, 1257, 2]
// Exports: getComponentChildren

// Module 6142 (getComponentChildren)
import GlobalUtils from "GlobalUtils" /* 1257 */;
import Server from "Server" /* 2123 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/interaction_components/getComponentChildren.tsx");

export function getComponentChildren(nextResult) {
  const type = nextResult.type;
  if (Server.ComponentType.ACTION_ROW === type) {
    return nextResult.components;
  } else if (Server.ComponentType.SECTION === type) {
    let components;
    if (null != nextResult.accessory) {
      const items1 = [];
      items1[HermesBuiltin.arraySpread(items1, nextResult.components, 0)] = nextResult.accessory;
      components = items1;
    } else {
      components = nextResult.components;
    }
    return components;
  } else if (Server.ComponentType.CONTAINER === type) {
    return nextResult.components;
  } else if (Server.ComponentType.LABEL === type) {
    const items2 = [nextResult.component];
    return items2;
  } else if (Server.ComponentType.COLLAPSIBLE === type) {
    const items = nextResult.items;
    return items.flatMap((components) => components.components);
  } else if (Server.ComponentType.OVERFLOW_MENU === type) {
    const groups = nextResult.groups;
    return groups.flatMap((components) => components.components);
  } else if (Server.ComponentType.SECTION_V2 === type) {
    let items4;
    if ("leadingAccessory" in nextResult) {
      const items3 = [, ];
      ({ leadingAccessory: arr2[0], trailingAccessory: arr2[1] } = nextResult);
      items4 = items3;
    } else {
      items4 = [, ];
      ({ leading_accessory: arr[0], trailing_accessory: arr[1] } = nextResult);
    }
    const tmp5 = _slicedToArray(items4, 2);
    const items5 = [tmp5[0], ];
    items5[HermesBuiltin.arraySpread(items5, nextResult.components, 1)] = tmp5[1];
    return items5.filter(GlobalUtils.isNotNullish);
  } else {
    const type2 = nextResult.type;
    return [];
  }
}
