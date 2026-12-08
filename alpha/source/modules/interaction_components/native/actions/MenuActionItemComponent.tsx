// Module ID: 12390
// Function ID: 12391
// Name: MenuActionItemComponent
// Dependencies: [19, 21, 8616, 2122, 11978, 6130, 5742, 12391, 6803, 12317, 5620, 7920, 2]
// Exports: default

// Module 12390 (MenuActionItemComponent)
import Fragment from "Fragment" /* 21 */;
import Server from "Server" /* 2122 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import InteractionComponentTypes from "InteractionComponentTypes" /* 6130 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 7920 */;
import showLongPressURLActionSheetDefault from "showLongPressURLActionSheet" /* 11978 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/interaction_components/native/actions/MenuActionItemComponent.tsx");

export default function MenuActionItemComponent(style) {
  let description;
  let disabled;
  let emoji;
  let isDisabled;
  let label;
  let str;
  let tmp5;
  let tmp8Result;
  let url;
  let visualState;
  style = style.style;
  ({ disabled, emoji, url } = style);
  ({ label, description } = style);
  let obj = style(visualState[2]);
  const componentState = obj.useComponentState(style);
  visualState = componentState.visualState;
  ({ executeStateUpdate: jsx, isDisabled } = componentState);
  let fn;
  if (style === style(visualState[3]).MenuActionItemStyle.LINK) {
    if (null != url) {
      fn = () => {
        const obj = { urlString: url };
        return showLongPressURLActionSheetDefault(obj);
      };
    }
  }
  if (visualState === style(visualState[5]).ActionComponentState.LOADING) {
    tmp5 = jsx(tmp(tmp2[6]).Ellipsis, { variant: "secondary", size: "sm" });
  } else if (style === style(visualState[3]).MenuActionItemStyle.LINK) {
    tmp5 = jsx(tmp(tmp2[7]).LinkExternalSmallIcon, { color: "text-muted" });
  }
  const tmp8 = jsx;
  let obj2 = {
    label,
    subLabel: description,
    variant: str,
    disabled,
    icon: tmp8Result,
    trailing: tmp5,
    onPress: function handlePress() {
      if (style === Server.MenuActionItemStyle.LINK) {
        const obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet();
        if (null != url) {
          const obj2 = { href: tmp8, shouldConfirm: true };
          const tmpResult = MaskedLinkUtils;
          tmpResult.handleClick(obj2);
        }
      } else if (visualState === InteractionComponentTypes.ActionComponentState.NORMAL) {
        jsx();
      }
    },
    onLongPress: fn
  };
  const TableRow = tmp(tmp2[8]).TableRow;
  str = "default";
  if (style === style(visualState[3]).MenuActionItemStyle.DANGER) {
    str = "danger";
  }
  if (!disabled) {
    disabled = visualState === tmp(tmp2[5]).ActionComponentState.DISABLED;
  }
  if (!disabled) {
    disabled = isDisabled;
  }
  tmp8Result = undefined;
  if (null != emoji) {
    const obj3 = { emoji };
    tmp8Result = tmp8(url(tmp2[9]), obj3);
  }
  return tmp8(TableRow, obj2);
};
