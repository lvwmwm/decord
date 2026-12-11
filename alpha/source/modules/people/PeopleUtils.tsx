// Module ID: 10618
// Function ID: 10619
// Name: PeopleUtils
// Dependencies: [5, 5184, 1071, 10619, 8015, 10620, 572, 5297, 2]

// Module 10618 (PeopleUtils)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import UserUtilsDefault from "UserUtils" /* 5297 */;
import RelationshipActionCreatorsDefault from "RelationshipActionCreators" /* 8015 */;
import GameRelationshipActionCreatorsDefault from "GameRelationshipActionCreators" /* 10619 */;
import AcceptFriendRequestModalActionCreators from "AcceptFriendRequestModalActionCreators" /* 10620 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import size from "module_2" /* 2 */;

let c2, c5, closure_3, onCancel;

function acceptFriendRequest(location) {
  let applicationId;
  let confirmStrangerRequest;
  let obj5;
  let result;
  let userId;
  ({ userId, applicationId, confirmStrangerRequest } = location);
  const _location = location.location;
  if (confirmStrangerRequest === undefined) {
    confirmStrangerRequest = false;
  }
  if (null != applicationId) {
    const obj2 = { userId, applicationId };
    const obj4 = GameRelationshipActionCreatorsDefault;
    result = obj4.acceptGameFriendRequest(obj2);
  } else {
    const obj3 = { userId, confirmStrangerRequest, context: obj5 };
    obj5 = { location: _location };
    obj = RelationshipActionCreatorsDefault;
    result = obj.acceptFriendRequest(obj3);
  }
  return result;
}
function acceptConfirmedFriendRequest() {
  return obj(...arguments);
}
let obj = function _acceptConfirmedFriendRequest() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        c5 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp3;
            c4 = 2;
            const obj4 = { confirmStrangerRequest: true };
            const merged = Object.assign(closure_0);
            c2 = 3;
            c5 = 1;
            const obj5 = { value: acceptFriendRequest(obj4), done: false };
            return obj5;
          }
        } else if (1 === c2) {
          c4 = 0;
          const onConfirm4 = closure_0.onConfirm;
          const tmp13 = closure_3;
          if (onConfirm4 != null) {
            onConfirm4();
          }
          throw tmp13;
        } else if (2 === c2) {
          c4 = 0;
          const onConfirm3 = closure_0.onConfirm;
          if (onConfirm3 != null) {
            onConfirm3();
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          const onConfirm2 = closure_0.onConfirm;
          if (onConfirm2 != null) {
            onConfirm2();
          }
          c5 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c4 = 0;
          const onConfirm = closure_0.onConfirm;
          if (onConfirm != null) {
            onConfirm();
          }
          const onSuccess = closure_0.onSuccess;
          if (onSuccess != null) {
            onSuccess();
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp21) {
        closure_3 = tmp21;
        if (0 === c4) {
          c5 = 3;
          throw tmp21;
        } else if (1 === tmp23) {
          c2 = 1;
        } else {
          c2 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const AbortCodes = Constants.AbortCodes;
obj = {
  removeFriend(arg0) {
    let applicationId;
    let userId;
    ({ userId, applicationId } = arg0);
    if (null != applicationId) {
      const obj2 = { userId, applicationId };
      const obj3 = GameRelationshipActionCreatorsDefault;
      obj3.removeGameFriend(obj2);
    } else {
      const obj4 = { location: tmp };
      obj = RelationshipActionCreatorsDefault;
      obj.removeFriend(userId, obj4);
    }
  },
  cancelFriendRequest(arg0) {
    let applicationId;
    let result;
    let userId;
    ({ userId, applicationId } = arg0);
    if (null != applicationId) {
      const obj2 = { userId, applicationId };
      const obj3 = GameRelationshipActionCreatorsDefault;
      result = obj3.cancelGameFriendRequest(obj2);
    } else {
      const obj4 = { location: tmp };
      obj = RelationshipActionCreatorsDefault;
      result = obj.cancelFriendRequest(userId, obj4);
    }
    return result;
  },
  acceptFriendRequest,
  maybeConfirmFriendRequestAccept(userId) {
    let applicationId2;
    let confirmStrangerRequest;
    let obj8;
    let onFinally;
    let userId2;
    userId = userId.userId;
    const applicationId = userId.applicationId;
    const _location = userId.location;
    const onConfirm = userId.onConfirm;
    const onSuccess = userId.onSuccess;
    ({ onCancel: AbortCodes, onFinally } = userId);
    const isStrangerResult = onSuccess.isStranger(userId);
    if (null == applicationId) {
      let flag = false;
      if (false !== isStrangerResult) {
        if (isStrangerResult) {
          let obj7 = userId(_location[5]);
          let obj3 = {
            onConfirm() {
                    obj = { userId, applicationId, location: _location, onConfirm, onSuccess };
                    return acceptConfirmedFriendRequest(obj);
                  },
            onCancel() {
                    if (AbortCodes != null) {
                      tmp();
                    }
                  },
            onFinally() {
                    if (onFinally != null) {
                      tmp();
                    }
                  }
          };
          let result = obj7.openAcceptFriendRequestConfirmModal(obj3);
        } else {
          let result1;
          obj = { userId, applicationId, location: _location };
          ({ userId: userId2, applicationId: applicationId2, confirmStrangerRequest } = obj);
          const _location2 = obj.location;
          if (confirmStrangerRequest === undefined) {
            confirmStrangerRequest = false;
          }
          if (null != applicationId2) {
            let obj5 = applicationId(_location[3]);
            let obj4 = { userId: userId2, applicationId: applicationId2 };
            result1 = obj5.acceptGameFriendRequest(obj4);
          } else {
            let obj2 = applicationId(_location[4]);
            let obj6 = { userId: userId2, confirmStrangerRequest, context: obj8 };
            obj8 = { location: _location2 };
            result1 = obj2.acceptFriendRequest(obj6);
          }
          const nextPromise = result1.then((body) => {
            let flag;
            obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel: AbortCodes };
            let code;
            if (body != null) {
              body = body.body;
              if (body != null) {
                code = body.code;
              }
            }
            if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
              const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
              const obj4 = DispatcherDefault;
              obj4.dispatch(obj3);
              const obj5 = {
                onConfirm() {
                    return closure_2_7(obj);
                  },
                onCancel() {
                    onCancel = obj.onCancel;
                    if (onCancel != null) {
                      onCancel();
                    }
                  }
              };
              const obj6 = AcceptFriendRequestModalActionCreators;
              const result = obj6.openAcceptFriendRequestConfirmModal(obj5);
              flag = true;
            } else {
              let ok;
              if (body != null) {
                ok = body.ok;
              }
              flag = false;
              if (ok) {
                const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                const obj2 = DispatcherDefault;
                obj2.dispatch(obj7);
                flag = false;
              }
            }
            if (!flag) {
              if (onConfirm != null) {
                onConfirm();
              }
              if (onSuccess != null) {
                onSuccess();
              }
            }
          });
          const catchPromise = nextPromise.catch((error) => {
            let flag;
            obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel: AbortCodes };
            let code;
            if (error != null) {
              const body = error.body;
              if (body != null) {
                code = body.code;
              }
            }
            if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
              const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
              const obj4 = DispatcherDefault;
              obj4.dispatch(obj3);
              const obj5 = {
                onConfirm() {
                    return closure_2_7(obj);
                  },
                onCancel() {
                    onCancel = obj.onCancel;
                    if (onCancel != null) {
                      onCancel();
                    }
                  }
              };
              const obj6 = AcceptFriendRequestModalActionCreators;
              const result = obj6.openAcceptFriendRequestConfirmModal(obj5);
              flag = true;
            } else {
              let ok;
              if (error != null) {
                ok = error.ok;
              }
              flag = false;
              if (ok) {
                const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                const obj2 = DispatcherDefault;
                obj2.dispatch(obj7);
                flag = false;
              }
            }
            if (!flag) {
              if (onConfirm != null) {
                onConfirm();
              }
            }
          });
          catchPromise.finally(() => {
            if (onFinally != null) {
              tmp();
            }
          });
        }
      }
    }
    const promise4 = acceptConfirmedFriendRequest({ userId, applicationId, location: _location, onConfirm, onSuccess });
    return promise4.finally(onFinally);
  },
  getDisplayName(id) {
    let nickname = RelationshipStore.getNickname(id.id);
    if (nickname == null) {
      obj = UserUtilsDefault;
      nickname = obj.getName(id);
    }
    return nickname;
  }
};
let result = size.fileFinishedImporting("modules/people/PeopleUtils.tsx");

export default obj;
