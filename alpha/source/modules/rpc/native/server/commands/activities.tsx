// Module ID: 16566
// Function ID: 16567
// Name: commands/activities
// Dependencies: [5, 5989, 1071, 6652, 16500, 5947, 16527, 7861, 10805, 16518, 7855, 5508, 7900, 6653, 6659, 10047, 5985, 2]

// Module 16566 (commands/activities)
import OAuth2Scopes from "OAuth2Scopes" /* 5947 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6652 */;
import RPCErrorDefault from "RPCError" /* 7861 */;
import instant_invite_InstantInviteUtils from "instant_invite/InstantInviteUtils" /* 10805 */;
import validateOpenInviteDialog from "validateOpenInviteDialog" /* 16527 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants_mod from "Constants" /* 5989 */;
import Constants_mod2 from "Constants" /* 1071 */;
import CONTEXT_MENU_ICON_NAMES_mod from "CONTEXT_MENU_ICON_NAMES" /* 16500 */;
import size from "module_2" /* 2 */;

let c2, c3, c4;

let RPCCommands;
let RPC_AUTHENTICATED_SCOPE;
let RPC_LOCAL_SCOPE;
let RPC_SCOPE_CONFIG;
let closure_4;
let hasOwnProperty;
let obj3;
let obj5;
let Constants = Constants_mod2;
({ RPC_AUTHENTICATED_SCOPE, RPC_LOCAL_SCOPE, RPC_SCOPE_CONFIG } = Constants);
Constants = Constants_mod2;
({ InstantInviteSources: closure_4, RPCCommands, RPCErrors: hasOwnProperty } = Constants);
const NativePermissionTypes = NativePermissionConstants.NativePermissionTypes;
let obj = {};
const OPEN_INVITE_DIALOG = RPCCommands.OPEN_INVITE_DIALOG;
let CONTEXT_MENU_ICON_NAMES = CONTEXT_MENU_ICON_NAMES_mod;
let obj2 = {
  scope: obj3,
  handler(socket) {
    let id;
    socket = socket.socket;
    const obj = validateOpenInviteDialog;
    const result = obj.validateOpenInviteDialog(socket);
    if (null != result.frameId) {
      const self = this;
      const self2 = this;
      const obj2 = { errorCode: hasOwnProperty.UNKNOWN_ERROR };
      const tmp11 = new RPCErrorDefault(obj2, "Cannot support frames (yet)");
      throw tmp11;
    } else {
      const obj3 = { source: constants.ACTIVITY_INVITE, targetApplicationId: id };
      id = socket.application.id;
      const showInstantInviteActionSheet = tmp(10805).showInstantInviteActionSheet;
      instant_invite_InstantInviteUtils;
      const result1 = showInstantInviteActionSheet(tmp4, obj3);
    }
  }
};
obj3 = {};
const createRPCCommand = CONTEXT_MENU_ICON_NAMES.createRPCCommand;
const OPEN_INVITE_DIALOG2 = RPCCommands.OPEN_INVITE_DIALOG;
const ANY = RPC_SCOPE_CONFIG.ANY;
const items = [OAuth2Scopes.OAuth2Scopes.RPC, RPC_LOCAL_SCOPE, RPC_AUTHENTICATED_SCOPE];
obj3[ANY] = items;
obj[OPEN_INVITE_DIALOG] = createRPCCommand(OPEN_INVITE_DIALOG2, obj2);
const INITIATE_IMAGE_UPLOAD = RPCCommands.INITIATE_IMAGE_UPLOAD;
CONTEXT_MENU_ICON_NAMES = CONTEXT_MENU_ICON_NAMES_mod;
let obj4 = {
  scope: obj5,
  handler(socket) {
    socket = socket.socket;
    return (async function(arg0, value) {
      let closure_0;
      let closure_1;
      let obj11;
      let obj14;
      let obj20;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let tmp;
          let obj6;
          let closure_3;
          let closure_4;
          let closure_5;
          let id;
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              socket = tmp4;
              tmp = undefined;
              obj6 = undefined;
              closure_3 = undefined;
              closure_4 = undefined;
              closure_5 = undefined;
              id = socket.application.id;
              if (null == id) {
                const obj4 = { errorCode: constants2.INVALID_COMMAND };
                const self11 = this;
                const self12 = this;
                const tmp75 = new tmp(c2[7])(obj4, "No application.");
                throw tmp75;
              } else {
                const obj22 = socket(c2[9]);
                const result = obj22.validateSocketFrameVisible(socket);
                let tmp50;
                if (tmp(c2[10])(socket)) {
                  tmp50 = tmp(c2[11])(socket.context.surface);
                }
                tmp = tmp50;
                if (null == tmp50) {
                  const obj5 = { errorCode: constants2.UNKNOWN_ERROR };
                  const self9 = this;
                  const self10 = this;
                  const tmp69 = new tmp(c2[7])(obj5, "Unable to find selected channel");
                  throw tmp69;
                } else {
                  obj6 = { mediaType: "photo", includeBase64: false, selectionLimit: 1 };
                  const obj24 = tmp(c2[13]);
                  if (!obj24.canUseAndroidPhotoPicker(obj6)) {
                    c2 = 1;
                    c3 = 3;
                    c4 = 1;
                    const obj7 = { value: obj11.requestPermission(constants.PHOTOS), done: false };
                    obj11 = tmp(c2[14]);
                    return obj7;
                  }
                }
              }
            }
          } else if (1 === c3) {
            c2 = 0;
            const obj8 = { errorCode: constants2.UNKNOWN_ERROR };
            const self7 = this;
            const self8 = this;
            const tmp45 = new tmp(c2[7])(obj8, "Failed requesting photo permissions");
            throw tmp45;
          } else if (2 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              closure_4 = value.assets[0];
              if (null == closure_4) {
                const obj10 = { errorCode: constants2.UNKNOWN_ERROR };
                const self5 = this;
                const self6 = this;
                const tmp38 = new tmp(c2[7])(obj10, "No image selected");
                throw tmp38;
              } else {
                const obj12 = { name: closure_4.fileName, type: closure_4.type, uri: closure_4.uri };
                c3 = 4;
                c4 = 1;
                const obj15 = { value: obj20.uploadImageAttachment(id, tmp, obj12), done: false };
                obj20 = socket(c2[15]);
                return obj15;
              }
            }
          } else if (3 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c4 = 3;
              const obj16 = { value, done: true };
              return obj16;
            } else {
              closure_3 = value;
              c2 = 0;
              const tmp25 = closure_3;
              if (!tmp25) {
                const obj17 = { errorCode: constants2.UNKNOWN_ERROR };
                const self3 = this;
                const self4 = this;
                const tmp31 = new tmp(c2[7])(obj17, "Missing photo permissions");
                throw tmp31;
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj18 = { value, done: true };
            return obj18;
          } else {
            closure_5 = value;
            if (null != closure_5) {
              if (null != closure_5.url) {
                if (!(closure_5 instanceof tmp(c2[16]))) {
                  const obj = { image_url: closure_5.url };
                  c4 = 3;
                  const obj19 = { value: obj, done: true };
                  return obj19;
                }
              }
            }
            const obj21 = { errorCode: constants2.UNKNOWN_ERROR };
            const _JSON = JSON;
            const self = this;
            const self2 = this;
            const tmp18 = tmp(c2[7]);
            const tmp182 = new tmp18(obj21, JSON.stringify(closure_5));
            throw tmp182;
          }
          const obj13 = socket(c2[9]);
          const result1 = obj13.validateSocketFrameVisible(closure_129_0);
          c3 = 2;
          c4 = 1;
          const obj23 = { value: obj14.launchImageLibraryAsync(obj6), done: false };
          obj14 = tmp(c2[13]);
          return obj23;
        } catch (tmp77) {
          if (0 === c2) {
            c4 = 3;
            throw tmp77;
          } else {
            c3 = 1;
          }
        }
      }
    })();
  }
};
obj5 = {};
const createRPCCommand2 = CONTEXT_MENU_ICON_NAMES.createRPCCommand;
const INITIATE_IMAGE_UPLOAD2 = RPCCommands.INITIATE_IMAGE_UPLOAD;
const ANY2 = RPC_SCOPE_CONFIG.ANY;
const items1 = [OAuth2Scopes.OAuth2Scopes.RPC, RPC_LOCAL_SCOPE, RPC_AUTHENTICATED_SCOPE];
obj5[ANY2] = items1;
obj[INITIATE_IMAGE_UPLOAD] = createRPCCommand2(INITIATE_IMAGE_UPLOAD2, obj4);
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/activities.tsx");

export default obj;
