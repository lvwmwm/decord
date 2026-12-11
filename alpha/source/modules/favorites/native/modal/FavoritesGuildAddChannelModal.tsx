// Module ID: 13857
// Function ID: 13858
// Name: FavoritesGuildAddChannelModal
// Dependencies: [5, 32, 19, 17, 5104, 9023, 21, 5242, 575, 13858, 13859, 9024, 1257, 5952, 1113, 10794, 13856, 1500, 1381, 9083, 3961, 10613, 13860, 13870, 13872, 2]
// Exports: default

// Module 13857 (FavoritesGuildAddChannelModal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import FavoritesConstants from "FavoritesConstants" /* 5104 */;
import UserRowConstants from "UserRowConstants" /* 9023 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3, c4, dependencyMap;

let c10;
let c9;
let obj2;
const View = react_native.View;
let closure_7 = FavoritesConstants.MAX_FAVORITES_ADD_CHANNEL_COUNT;
const UserRowModes = UserRowConstants.UserRowModes;
({ jsx: c9, jsxs: c10 } = Fragment);
let obj = { container: obj2 };
obj2 = { flex: 1, display: "flex", backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let closure_11 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/favorites/native/modal/FavoritesGuildAddChannelModal.tsx");

export default function FavoritesGuildAddChannelModal(parentId) {
  let closure_2;
  let first;
  let intl;
  let items2;
  let items3;
  let num;
  let tmp13Result;
  parentId = parentId.parentId;
  first = undefined;
  dependencyMap = undefined;
  let height;
  const source = parentId.source;
  const tmp = closure_11();
  const tmp3 = dependencyMap;
  const tmp4 = first(13858)();
  first(13859)(source);
  const tmp2 = first;
  [first, dependencyMap] = react.useState([]);
  const callback = react.useCallback((arg0) => {
    closure_2(arg0);
  }, []);
  const items = [parentId, first];
  const callback1 = react.useCallback(height(function*(arg0, value) {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let c2;
        let _null;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c2 = 0;
            let closure_1 = tmp;
            _null = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: Promise.all(first.map(_null(c2[11]).getOrResolveChannelIdFromDestinationId)), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          _null = value.filter(_null(c2[12]).isNotNullish);
          if (0 !== _null.length) {
            const obj = { channelIds: _null, parentId: _null, source: "modal" };
            const tmp18 = _null(c2[15]);
            _null = closure_130_0;
            const addFavoriteChannels = tmp18.addFavoriteChannels;
            if (closure_130_0 == null) {
              _null = null;
            }
            addFavoriteChannels(obj);
            const obj2 = _null(c2[16]);
            const result = obj2.closeFavoritesGuildAddChannelModal();
          } else {
            const presentError = _null(c2[13]).presentError;
            const tmp8 = _null(c2[13]);
            const intl = _null(c2[14]).intl;
            presentError(intl.string(_null(c2[14]).t.R0RpRX));
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp32) {
        c4 = 3;
        throw tmp32;
      }
    }
  }), items);
  height = first(1500)({ ignoreKeyboard: true }).height;
  const items1 = [height];
  let obj = {
    style: react.useMemo(() => {
      height = "100%";
      PlatformUtils;
      return { height };
    }, items1),
    children: items2
  };
  let obj2 = { title: intl.string(first(3961).Rp35U1), onClose: parentId(13856).closeFavoritesGuildAddChannelModal };
  const tmp12 = first(9083);
  intl = parentId(1113).intl;
  items2 = [closure_9(tmp12, obj2), ];
  let obj3 = { style: tmp.container, children: items3 };
  items3 = [closure_9(first(10613), { absolute: true }), , ];
  let obj4 = { rowMode: UserRowModes.TOGGLE, initialSelectedDestinations: [], onSelectedDestinationChange: callback, channelFilter: tmp4, insetEnd: num, disableGradient: true, disableStickySections: true, disableSelection: first.length >= closure_7 };
  num = 0;
  const tmp14 = first(13860);
  if (first.length > 0) {
    num = tmp2(575).space.PX_80;
  }
  items3[1] = closure_9(tmp14, obj4);
  let obj5 = { isVisible: length > 0, floatingBackgroundColor: tmp.container.backgroundColor, text: tmp13Result.getFavoritesAddButtonLabel(first.length), onPress: callback1 };
  const ModalFloatingAction = tmp13(13870).ModalFloatingAction;
  tmp13Result = parentId(13872);
  items3[2] = closure_9(ModalFloatingAction, obj5);
  items2[1] = closure_10(View, obj3);
  return closure_10(View, obj);
};
