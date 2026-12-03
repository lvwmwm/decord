// Module ID: 10524
// Function ID: 10525
// Name: components/InstantInviteConstants
// Dependencies: [17, 10504, 1071, 10525, 9155, 575, 1112, 10499, 10491, 5876, 10528, 1629, 10529, 5581, 10530, 2123, 10498, 1380, 10548, 10549, 5852, 5971, 5580, 10550, 10551, 10552, 10553, 10554, 10555, 10556, 10557, 2]

// Module 10524 (components/InstantInviteConstants)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1112 */;
import asyncRequire from "asyncRequire" /* 2123 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5580 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import AssetRegistryDefault from "AssetRegistry" /* 5876 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 5971 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 9155 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 10491 */;
import getInviteURLDefault from "getInviteURL" /* 10498 */;
import ShareDefault from "Share" /* 10525 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 10528 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 10529 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 10548 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 10549 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 10550 */;
import AssetRegistryDefault9 from "AssetRegistry" /* 10551 */;
import AssetRegistryDefault10 from "AssetRegistry" /* 10552 */;
import AssetRegistryDefault11 from "AssetRegistry" /* 10553 */;
import AssetRegistryDefault12 from "AssetRegistry" /* 10554 */;
import AssetRegistryDefault13 from "AssetRegistry" /* 10555 */;
import AssetRegistryDefault14 from "AssetRegistry" /* 10556 */;
import AssetRegistryDefault15 from "AssetRegistry" /* 10557 */;
import InstantInviteConstants from "InstantInviteConstants" /* 10504 */;
import Constants from "Constants" /* 1071 */;
import MetaQuestUtils_mod from "MetaQuestUtils" /* 1629 */;
import PlatformUtils_mod from "PlatformUtils" /* 1380 */;
import DCDSendUtils_mod from "DCDSendUtils" /* 5852 */;
import InstantInviteUtils_mod from "instant_invite/InstantInviteUtils" /* 10499 */;
import size from "module_2" /* 2 */;

let DCDSendUtils;
let InstantInviteUtils;
let MetaQuestUtils;
let importDefaultResult;
let importDefaultResult1;
let importDefaultResult2;
let importDefaultResult3;
let metroImportDefault;
let metroRequire;
let resolve;
const Linking = react_native.Linking;
const SHARE_APPS_KEY = InstantInviteConstants.SHARE_APPS_KEY;
const SHARE_URLS = InstantInviteConstants.SHARE_URLS;
({ InviteOptionsType: metroRequire, SendTypes: metroImportDefault } = Constants);
let obj = { SHARE: 0, [0]: "SHARE", COPY: 1, [1]: "COPY", QR_CODE: 2, [2]: "QR_CODE", MESSAGES: 3, [3]: "MESSAGES", MAIL: 4, [4]: "MAIL", FB_MESSENGER: 5, [5]: "FB_MESSENGER", GMAIL: 6, [6]: "GMAIL", TELEGRAM: 7, [7]: "TELEGRAM", TWITTER: 8, [8]: "TWITTER", WHATSAPP: 9, [9]: "WHATSAPP", LINE: 10, [10]: "LINE" };
let obj2 = {
  type: obj.SHARE,
  icon: ShareDefault,
  isAvailable: Promise.resolve(true),
  IconComponent: AssetRegistryDefault2,
  backgroundColor: nativeDefault.unsafe_rawColors.BRAND_500,
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.wPadMa);
  },
  onPress(code) {
    let _location;
    let channel;
    let message;
    code = code.code;
    ({ channel, message, location: _location } = code);
    const obj = InstantInviteUtils;
    return obj.handleOpenShareSheet(code, channel, message, _location);
  }
};
const items = [obj2, , , , , , , , , , ];
let obj3 = {
  type: obj.COPY,
  icon: AssetRegistryDefault3,
  isAvailable: Promise.resolve(true),
  IconComponent: AssetRegistryDefault,
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.WqhZss);
  },
  onPress(arg0) {
    let _location;
    let channel;
    let code;
    ({ channel, code, location: _location } = arg0);
    const obj = InstantInviteUtils;
    return obj.handleCopy(code, channel, _location);
  }
};
items[1] = obj3;
const obj4 = {
  type: obj.QR_CODE,
  icon: AssetRegistryDefault4,
  isAvailable: resolve(!MetaQuestUtils.isMetaQuest()),
  IconComponent: AssetRegistryDefault5,
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.rriLm1);
  },
  onPress(code) {
    let _location;
    let channel;
    code = code.code;
    ({ channel, location: _location } = code);
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    const obj = { link: getInviteURLDefault(code), location: _location, channel };
    const tmp2 = asyncRequire(10530, dependencyMap.paths);
    const combined = "InstantInviteQRCodeActionSheet-" + code;
    openLazy(tmp2, combined, obj, "stack");
  }
};
resolve = Promise.resolve;
MetaQuestUtils = MetaQuestUtils_mod;
items[2] = obj4;
const obj5 = {
  type: obj.MESSAGES,
  fullIcon: importDefaultResult,
  icon: importDefaultResult1,
  isAvailable: DCDSendUtils.canSendSMS(),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.AQKfCj);
  },
  onPress(channel) {
    let _location;
    let message;
    channel = channel.channel;
    const code = channel.code;
    ({ message, location: _location } = channel);
    let tmp = channel;
    let obj = channel(10499);
    obj.trackOptionClicked(code, channel, constants.SMS, _location);
    let obj2 = channel(1380);
    if (obj2.isIOS()) {
      let obj3 = code(5581);
      obj3.hideActionSheet();
    }
    const tmpResult = tmp(5852);
    tmpResult.sendSMS({ body: message }, (arg0, arg1, arg2) => {
      let id;
      let intl;
      let obj2;
      const tmp = arg0;
      if (tmp) {
        const obj = { inviteKey: code, channelId: id, messageId: null, location: "SMS Option", overrideProperties: obj2 };
        id = undefined;
        const trackInvite = MessageActionCreatorsDefault.trackInvite;
        MessageActionCreatorsDefault;
        if (channel != null) {
          id = channel.id;
        }
        if (id == null) {
          id = null;
        }
        obj2 = { send_type: metroImportDefault.SMS };
        trackInvite(obj);
      }
      const tmp10 = arg2;
      if (tmp10) {
        const obj3 = { body: intl.string(intl2.t["1ieAR5"]), isDismissable: true };
        const show = actions_AlertActionCreatorsDefault.show;
        actions_AlertActionCreatorsDefault;
        intl = intl2.intl;
        show(obj3);
      }
    });
  }
};
let PlatformUtils = PlatformUtils_mod;
importDefaultResult = undefined;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault6;
}
PlatformUtils = PlatformUtils_mod;
importDefaultResult1 = undefined;
if (PlatformUtils.isAndroid()) {
  importDefaultResult1 = AssetRegistryDefault7;
}
DCDSendUtils = DCDSendUtils_mod;
items[3] = obj5;
const obj6 = {
  type: obj.MAIL,
  fullIcon: importDefaultResult2,
  icon: importDefaultResult3,
  isAvailable: DCDSendUtils.canSendMail(),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.QaAypP);
  },
  onPress(channel) {
    let _location;
    let message;
    channel = channel.channel;
    const code = channel.code;
    ({ message, location: _location } = channel);
    let tmp = channel;
    let obj = channel(10499);
    obj.trackOptionClicked(code, channel, constants.EMAIL, _location);
    let obj2 = channel(1380);
    if (obj2.isIOS()) {
      let obj3 = code(5581);
      obj3.hideActionSheet();
    }
    const tmpResult = tmp(5852);
    tmpResult.sendMail({ subject: "", body: message }, (arg0, arg1, arg2, arg3) => {
      let id;
      let intl;
      let obj2;
      const tmp = arg0;
      if (tmp) {
        const obj = { inviteKey: code, channelId: id, messageId: null, location: "Email Option", overrideProperties: obj2 };
        id = undefined;
        const trackInvite = MessageActionCreatorsDefault.trackInvite;
        MessageActionCreatorsDefault;
        if (channel != null) {
          id = channel.id;
        }
        if (id == null) {
          id = null;
        }
        obj2 = { send_type: metroImportDefault.EMAIL };
        trackInvite(obj);
      }
      const tmp10 = arg3;
      if (tmp10) {
        const obj3 = { body: intl.string(intl2.t["1ieAR5"]), isDismissable: true };
        const show = actions_AlertActionCreatorsDefault.show;
        actions_AlertActionCreatorsDefault;
        intl = intl2.intl;
        show(obj3);
      }
    });
  }
};
PlatformUtils = PlatformUtils_mod;
importDefaultResult2 = undefined;
if (PlatformUtils.isIOS()) {
  importDefaultResult2 = AssetRegistryDefault8;
}
PlatformUtils = PlatformUtils_mod;
importDefaultResult3 = undefined;
if (PlatformUtils.isAndroid()) {
  importDefaultResult3 = AssetRegistryDefault9;
}
DCDSendUtils = DCDSendUtils_mod;
items[4] = obj6;
const obj7 = {
  type: obj.FB_MESSENGER,
  fullIcon: AssetRegistryDefault10,
  isAvailable: InstantInviteUtils.isAppInstalled(SHARE_APPS_KEY.MESSENGER),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.P0R3ZF);
  },
  onPress(code) {
    let _location;
    let channel;
    code = code.code;
    ({ channel, location: _location } = code);
    const tmp = getInviteURLDefault(code);
    const obj = InstantInviteUtils;
    obj.trackOptionClicked(code, channel, metroRequire.MESSENGER, _location);
    Linking.openURL(SHARE_URLS[SHARE_APPS_KEY.MESSENGER](tmp));
  }
};
InstantInviteUtils = InstantInviteUtils_mod;
items[5] = obj7;
const obj8 = {
  type: obj.GMAIL,
  fullIcon: AssetRegistryDefault11,
  isAvailable: InstantInviteUtils.isAppInstalled(SHARE_APPS_KEY.GMAIL),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t["14o9ZT"]);
  },
  onPress(code) {
    let _location;
    let channel;
    let message;
    code = code.code;
    ({ channel, message, location: _location } = code);
    const obj = InstantInviteUtils;
    obj.trackOptionClicked(code, channel, metroRequire.GMAIL, _location);
    Linking.openURL(SHARE_URLS[SHARE_APPS_KEY.GMAIL]("", message));
  }
};
InstantInviteUtils = InstantInviteUtils_mod;
items[6] = obj8;
const obj9 = {
  type: obj.TELEGRAM,
  fullIcon: AssetRegistryDefault12,
  isAvailable: InstantInviteUtils.isAppInstalled(SHARE_APPS_KEY.TELEGRAM),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t["148qIV"]);
  },
  onPress(code) {
    let _location;
    let channel;
    let message;
    code = code.code;
    ({ channel, message, location: _location } = code);
    const tmp = getInviteURLDefault(code);
    const obj = InstantInviteUtils;
    obj.trackOptionClicked(code, channel, metroRequire.TELEGRAM, _location);
    Linking.openURL(SHARE_URLS[SHARE_APPS_KEY.TELEGRAM](message, tmp));
  }
};
InstantInviteUtils = InstantInviteUtils_mod;
items[7] = obj9;
const obj10 = {
  type: obj.TWITTER,
  fullIcon: AssetRegistryDefault13,
  isAvailable: InstantInviteUtils.isAppInstalled(SHARE_APPS_KEY.TWITTER),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.oAiltV);
  },
  onPress(code) {
    let _location;
    let channel;
    let message;
    code = code.code;
    ({ channel, message, location: _location } = code);
    const obj = InstantInviteUtils;
    obj.trackOptionClicked(code, channel, metroRequire.TWITTER, _location);
    Linking.openURL(SHARE_URLS[SHARE_APPS_KEY.TWITTER](message));
  }
};
InstantInviteUtils = InstantInviteUtils_mod;
items[8] = obj10;
const obj11 = {
  type: obj.WHATSAPP,
  fullIcon: AssetRegistryDefault14,
  isAvailable: InstantInviteUtils.isAppInstalled(SHARE_APPS_KEY.WHATSAPP),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.viazhS);
  },
  onPress(code) {
    let _location;
    let channel;
    let message;
    code = code.code;
    ({ channel, message, location: _location } = code);
    const obj = InstantInviteUtils;
    obj.trackOptionClicked(code, channel, metroRequire.WHATSAPP, _location);
    Linking.openURL(SHARE_URLS[SHARE_APPS_KEY.WHATSAPP](message));
  }
};
InstantInviteUtils = InstantInviteUtils_mod;
items[9] = obj11;
const obj12 = {
  type: obj.LINE,
  fullIcon: AssetRegistryDefault15,
  isAvailable: InstantInviteUtils.isAppInstalled(SHARE_APPS_KEY.LINE),
  getLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t.kqgslH);
  },
  onPress(code) {
    let _location;
    let channel;
    let message;
    code = code.code;
    ({ channel, message, location: _location } = code);
    const obj = InstantInviteUtils;
    obj.trackOptionClicked(code, channel, metroRequire.LINE, _location);
    Linking.openURL(SHARE_URLS[SHARE_APPS_KEY.LINE](message));
  }
};
InstantInviteUtils = InstantInviteUtils_mod;
items[10] = obj12;
const items1 = [, ];
[arr2[0], arr2[1]] = items;
const result = size.fileFinishedImporting("modules/instant_invite/native/components/InstantInviteConstants.tsx");

export const ShareItemType = obj;
export const SHARE_ITEMS = items;
export const SHARE_ITEMS_DEFAULT = items1;
