// Module ID: 14088
// Function ID: 14089
// Name: ForumDisplaySettingsActionSheet
// Dependencies: [32, 19, 5151, 12768, 21, 1114, 5159, 5160, 5161, 504, 5836, 8348, 7776, 7719, 9263, 7063, 5826, 575, 7013, 7016, 2]
// Exports: default

// Module 14088 (ForumDisplaySettingsActionSheet)
import Tracking from "Tracking" /* 8348 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import ForumChannelStore from "ForumChannelStore" /* 12768 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let react = react_mod;
({ useForumChannelStoreApi: metroRequire, useForumChannelStore: metroImportDefault } = ForumChannelStore);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let result = size.fileFinishedImporting("modules/forums/native/ForumDisplaySettingsActionSheet.tsx");

export default function ForumDisplaySettingsActionSheet(channelId) {
  let ActionSheetHeaderPressableText;
  let BottomSheetScrollView;
  let BottomSheetTitleHeader;
  let _undefined;
  let _undefined3;
  let _undefined4;
  let c10;
  let c11;
  let c6;
  let c7;
  let c8;
  let c9;
  let closure_4;
  let forumLayout;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj15;
  let obj3;
  let obj4;
  channelId = channelId.channelId;
  let sortOrder;
  let closure_5;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  let ref;
  let ref1;
  let ref2;
  let obj = channelId(sortOrder[9]);
  const items = [closure_5];
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp3 = c7(channelId);
  sortOrder = tmp3.sortOrder;
  const layoutType = tmp3.layoutType;
  const tagSetting = tmp3.tagSetting;
  react = c6();
  let isGameInvitesChannelResult;
  if (stateFromStores != null) {
    isGameInvitesChannelResult = stateFromStores.isGameInvitesChannel();
  }
  closure_5 = !isGameInvitesChannelResult;
  let tmp5 = layoutType(react.useState(sortOrder), 2);
  [c6, c7] = tmp5;
  [c8, c9] = layoutType(react.useState(layoutType), 2);
  const tmp6 = layoutType(react.useState(layoutType), 2);
  [c10, c11] = layoutType(react.useState(tagSetting), 2);
  const tmp7 = layoutType(react.useState(tagSetting), 2);
  ref = react.useRef(null);
  ref1 = react.useRef(null);
  ref2 = react.useRef(null);
  const tmpResult = channelId(sortOrder[10]);
  const unmountEffect = tmpResult.useUnmountEffect(() => {
    if (null != stateFromStores) {
      if (sortOrder !== sortOrder) {
        const obj5 = { guildId: null, channelId: null, sortOrder };
        ({ guild_id: obj2.guildId, id: obj2.channelId } = stateFromStores);
        const obj = Tracking;
        const result = obj.trackForumSortOrderUpdated(obj5);
      }
      const tmp5 = closure_5;
      if (tmp5) {
        if (layoutType !== forumLayout) {
          const obj6 = { guildId: null, channelId: null, forumLayout };
          ({ guild_id: obj4.guildId, id: obj4.channelId } = stateFromStores);
          const obj3 = Tracking;
          const result1 = obj3.trackForumLayoutUpdated(obj6);
        }
        const state = closure_4.getState();
        state.setLayoutType(channelId, forumLayout);
      }
      const state1 = closure_4.getState();
      state1.setSortOrder(channelId, sortOrder);
      const state2 = closure_4.getState();
      state2.setTagSetting(channelId, c10);
    }
  });
  [][0] = stateFromStores;
  if (null == stateFromStores) {
    return null;
  } else {
    const tmp13 = null != stateFromStores.availableTags && stateFromStores.availableTags.length > 0;
    const obj2 = { scrollable: true, header: c8(BottomSheetTitleHeader, obj3), children: tmp14(BottomSheetScrollView, obj15) };
    const ActionSheet = tmp(tmp2[12]).ActionSheet;
    obj3 = { title: intl.string(tmp(tmp2[5]).t.xyYt8A), leading: c8(ActionSheetHeaderPressableText, obj4) };
    BottomSheetTitleHeader = tmp(tmp2[13]).BottomSheetTitleHeader;
    intl = tmp(tmp2[5]).intl;
    obj4 = { onPress: tmp12, label: intl2.string(tmp(tmp2[5]).t.yBZMsQ) };
    ActionSheetHeaderPressableText = tmp(tmp2[14]).ActionSheetHeaderPressableText;
    intl2 = tmp(tmp2[5]).intl;
    BottomSheetScrollView = tmp(tmp2[15]).BottomSheetScrollView;
    let obj5 = { direction: "vertical", spacing: stateFromStores(tmp2[17]).space.PX_16, children: items2 };
    const Stack = tmp(tmp2[16]).Stack;
    let obj6 = {
      groupRef: ref,
      hasIcons: false,
      defaultValue: sortOrder,
      onChange: function handleSortOrderChange(arg0) {
          _undefined(arg0);
        },
      title: intl3.string(tmp(tmp2[5]).t.f8wNDl),
      accessibilityLabel: intl4.string(tmp(tmp2[5]).t.f8wNDl),
      children: items1.map((label) => {
          const value = label.value;
          return forumLayout(channelId(sortOrder[19]).TableRadioRow, { label: label.label, value }, value);
        })
    };
    const TableRadioGroup = tmp(tmp2[18]).TableRadioGroup;
    intl3 = tmp(tmp2[5]).intl;
    intl4 = tmp(tmp2[5]).intl;
    const obj7 = { label: intl5.string(channelId(sortOrder[5]).t.jOPmcI), value: channelId(sortOrder[6]).ThreadSortOrder.LATEST_ACTIVITY };
    intl5 = tmp(tmp2[5]).intl;
    items1 = [obj7, ];
    const obj8 = { label: intl6.string(channelId(sortOrder[5]).t.UIltXd), value: channelId(sortOrder[6]).ThreadSortOrder.CREATION_DATE };
    intl6 = tmp(tmp2[5]).intl;
    items1[1] = obj8;
    items2 = [c8(TableRadioGroup, obj6), , ];
    let tmp14Result = null;
    const tmp15 = c9;
    if (stateFromStores.isForumChannel()) {
      tmp14Result = null;
      if (!isGameInvitesChannelResult) {
        const obj9 = {
          groupRef: ref1,
          hasIcons: false,
          defaultValue: layoutType,
          onChange: function handleLayoutTypeChange(arg0) {
                  _undefined3(arg0);
                },
          title: intl7.string(channelId(sortOrder[5]).t.mFMDSq),
          accessibilityLabel: intl8.string(channelId(sortOrder[5]).t.mFMDSq),
          children: items3.map((label) => {
                  const value = label.value;
                  return forumLayout(channelId(sortOrder[19]).TableRadioRow, { label: label.label, value }, value);
                })
        };
        const TableRadioGroup2 = tmp(tmp2[18]).TableRadioGroup;
        intl7 = tmp(tmp2[5]).intl;
        intl8 = tmp(tmp2[5]).intl;
        const obj10 = { label: intl9.string(channelId(sortOrder[5]).t["NJFr+g"]), value: channelId(sortOrder[7]).ForumLayout.LIST };
        intl9 = tmp(tmp2[5]).intl;
        items3 = [obj10, ];
        const obj11 = { label: intl10.string(channelId(sortOrder[5]).t.wKeggb), value: channelId(sortOrder[7]).ForumLayout.GRID };
        intl10 = tmp(tmp2[5]).intl;
        items3[1] = obj11;
        tmp14Result = tmp14(TableRadioGroup2, obj9);
      }
    }
    items2[1] = tmp14Result;
    let tmp14Result2 = null;
    if (tmp13) {
      const obj12 = {
        groupRef: ref2,
        hasIcons: false,
        defaultValue: tagSetting,
        onChange: function handleTagSettingChange(arg0) {
              _undefined4(arg0);
            },
        title: intl11.string(channelId(sortOrder[5]).t.Paxaug),
        accessibilityLabel: intl12.string(channelId(sortOrder[5]).t.f8wNDl),
        children: items4.map((label) => {
              const value = label.value;
              return forumLayout(channelId(sortOrder[19]).TableRadioRow, { label: label.label, value }, value);
            })
      };
      const TableRadioGroup3 = tmp(tmp2[18]).TableRadioGroup;
      intl11 = tmp(tmp2[5]).intl;
      intl12 = tmp(tmp2[5]).intl;
      const obj13 = { label: intl13.string(channelId(sortOrder[5]).t.rQ0ctQ), value: channelId(sortOrder[8]).ThreadSearchTagSetting.MATCH_SOME };
      intl13 = tmp(tmp2[5]).intl;
      items4 = [obj13, ];
      const obj14 = { label: intl14.string(channelId(sortOrder[5]).t.FCXUu0), value: channelId(sortOrder[8]).ThreadSearchTagSetting.MATCH_ALL };
      intl14 = tmp(tmp2[5]).intl;
      items4[1] = obj14;
      tmp14Result2 = tmp14(TableRadioGroup3, obj12);
    }
    items2[2] = tmp14Result2;
    obj15 = { children: tmp15(Stack, obj5) };
    return c8(ActionSheet, obj2);
  }
};
