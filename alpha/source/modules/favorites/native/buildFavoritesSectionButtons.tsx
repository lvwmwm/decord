// Module ID: 10900
// Function ID: 10901
// Name: buildFavoritesSectionButtons
// Dependencies: [5, 10883, 2127, 1114, 4012, 9968, 9966, 2]
// Exports: default

// Module 10900 (buildFavoritesSectionButtons)
import _modDef4012 from "module_4012" /* 4012 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c2, c3;

let obj = function _removeChannelFromFavorites() {
  let paths;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            c2 = 1;
            c3 = 1;
            const obj4 = { value: require("asyncRequire")(paths[1], paths.paths), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          const result = value.removeFavoriteChannel(closure_0);
          c3 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp11) {
        c3 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
let result = size.fileFinishedImporting("modules/favorites/native/buildFavoritesSectionButtons.tsx");

export default function buildFavoritesSectionButtons(channelId) {
  let intl;
  let intl2;
  channelId = channelId.channelId;
  let tmp2 = null;
  if (channelId.canFavoriteChannel) {
    let tmp3;
    if (channelId.isChannelInFavorites) {
      const obj2 = {
        label: intl2.string(_modDef4012.TN4nAX),
        IconComponent: channelId(9968).StarIcon,
        isDestructive: true,
        onPress() {
              function removeChannelFromFavorites() {
                return closure_1_4(...arguments);
              }
              return removeChannelFromFavorites(channelId);
            }
      };
      intl2 = channelId(1114).intl;
      tmp3 = obj2;
    } else {
      tmp3 = null;
      if (!tmp) {
        obj = { label: intl.string(_modDef4012.G9fGlP), IconComponent: channelId(9966).StarOutlineIcon, onPress: channelId.addToFavorites };
        intl = channelId(1114).intl;
        tmp3 = obj;
      }
    }
    tmp2 = tmp3;
  }
  return tmp2;
};
