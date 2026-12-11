// Module ID: 15552
// Function ID: 15553
// Name: InputHost
// Dependencies: [5, 1071, 15553, 3, 15551, 15554, 5455, 15555, 1258, 2]

// Module 15552 (InputHost)
import LoggerDefault from "Logger" /* 3 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import RTCConnection from "RTCConnection" /* 5455 */;
import InputEvent from "InputEvent" /* 15551 */;
import PtcAnalytics from "PtcAnalytics" /* 15553 */;
import PassTheControllerExperimentDefault from "PassTheControllerExperiment" /* 15555 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c1, c2, logger;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/pass_the_controller/InputHost.tsx");
class InputHost {
  constructor(connection, pid, _streamKey, onGrab, onDrop) {
    const merged = Object.assign({ started: null, holdStarted: null, requests: 0, accepted: 0, heldMs: 0, ended: false, endReason: "host_disabled", holderSessionId: null, holderUserId: null });
    merged[0] = performance.now();
    const obj2 = PtcAnalytics;
    merged.analytics = obj2.ptcContext(_streamKey, "host");
    merged.pid = pid;
    merged.connection = connection;
    merged.guildId = merged.analytics.guild_id;
    merged.onGrab = onGrab;
    merged.onDrop = onDrop;
    merged.hook = null;
    merged._connectHook(pid);
    const _handleKey = merged._handleKey;
    merged.keyHandler = _handleKey.bind(merged);
    const _handleMouseButton = merged._handleMouseButton;
    merged.mouseButtonHandler = _handleMouseButton.bind(merged);
    const _handleMouseMove = merged._handleMouseMove;
    merged.mouseMoveHandler = _handleMouseMove.bind(merged);
    const _handleMouseWheel = merged._handleMouseWheel;
    merged.mouseWheelHandler = _handleMouseWheel.bind(merged);
    const _handleGamepadPlug = merged._handleGamepadPlug;
    merged.gamepadPlugHandler = _handleGamepadPlug.bind(merged);
    const _handleGamepadButton = merged._handleGamepadButton;
    merged.gamepadButtonHandler = _handleGamepadButton.bind(merged);
    const _handleGamepadStick = merged._handleGamepadStick;
    merged.gamepadStickHandler = _handleGamepadStick.bind(merged);
    const _handleGamepadTrigger = merged._handleGamepadTrigger;
    merged.gamepadTriggerHandler = _handleGamepadTrigger.bind(merged);
    const _handleGrab = merged._handleGrab;
    merged.grabHandler = _handleGrab.bind(merged);
    const _handleDrop = merged._handleDrop;
    merged.dropHandler = _handleDrop.bind(merged);
    merged.logger = new LoggerDefault("InputHost");
    new LoggerDefault("InputHost");
    connection.on(InputEvent.InputEvent.Key, merged.keyHandler);
    connection.on(InputEvent.InputEvent.MouseButton, merged.mouseButtonHandler);
    connection.on(InputEvent.InputEvent.MouseMove, merged.mouseMoveHandler);
    connection.on(InputEvent.InputEvent.MouseWheel, merged.mouseWheelHandler);
    connection.on(InputEvent.InputEvent.ControllerPlug, merged.gamepadPlugHandler);
    connection.on(InputEvent.InputEvent.ControllerButton, merged.gamepadButtonHandler);
    connection.on(InputEvent.InputEvent.ControllerStick, merged.gamepadStickHandler);
    connection.on(InputEvent.InputEvent.ControllerTrigger, merged.gamepadTriggerHandler);
    connection.on(InputEvent.InputEvent.Grab, merged.grabHandler);
    connection.on(InputEvent.InputEvent.Drop, merged.dropHandler);
    connection.setHosting(true);
    const obj3 = PtcAnalytics;
    obj3.trackPtcAction(merged.analytics, "host_enabled");
    return merged;
  }
  _connectHook(pid) {
    const self = this;
    return (async (arg0, value) => {
      let closure_0;
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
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
          c2 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              pid = self;
              const _handleHookConnect = self._handleHookConnect;
              c1 = 1;
              const obj2 = pid(c2[5]);
              c2 = 1;
              const obj5 = {
                value: obj2.connectToHook(pid, _handleHookConnect.bind(self), () => {

                        }),
                done: false
              };
              return obj5;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            pid.hook = value;
            c2 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp9) {
          c2 = 3;
          throw tmp9;
        }
      }
    })();
  }
  _handleHookConnect() {
    if (null != this.hook) {
      const hook = this.hook;
      const _JSON = JSON;
      hook.sendCommand(JSON.stringify({ message: "inject_input", inject: true }));
    }
  }
  _handleGrab(holderUserId, holderSessionId) {
    let obj2;
    const self = this;
    const obj = { guest_user_id: obj2.castUserId(holderUserId.toString()), ptc_session_id: String(holderSessionId) };
    const merged = Object.assign(this.analytics);
    this.requests = this.requests + 1;
    obj2 = RTCConnection;
    const obj3 = PtcAnalytics;
    obj3.trackPtcAction(obj, "grab_requested");
    const tmp5 = null != this.holderSessionId && holderUserId === self.holderUserId;
    if (tmp5) {
      self.endControl("same_guest_regrab");
      const connection = self.connection;
      connection.sendDrop(self.holderSessionId);
      self.holderSessionId = null;
    }
    if (null != self.holderSessionId) {
      if (null != self.guildId) {
        const obj5 = { guildId: self.guildId, location: "_handleGrab" };
        const obj4 = PassTheControllerExperimentDefault;
        if (obj4.getConfig(obj5).allowWrestling) {
          self.endControl("wrestling_replaced");
          self._handleGamepadPlug(self.holderSessionId, false);
          const connection3 = self.connection;
          connection3.sendDrop(self.holderSessionId);
        }
      }
      const tmp2Result = PtcAnalytics;
      tmp2Result.trackPtcAction(obj, "grab_resolved", { outcome: "rejected_busy" });
      const connection2 = self.connection;
      connection2.sendDrop(holderSessionId);
    }
    self.accepted = self.accepted + 1;
    self.holdStarted = performance.now();
    const tmp2Result4 = PtcAnalytics;
    tmp2Result4.trackPtcAction(obj, "grab_resolved", { outcome: "accepted" });
    const tmp2Result5 = PtcAnalytics;
    tmp2Result5.trackPtcAction(obj, "control_started");
    self.holderSessionId = holderSessionId;
    self.holderUserId = holderUserId;
    const connection4 = self.connection;
    connection4.sendGrabAllow(holderSessionId);
    const onGrab = self.onGrab;
    const tmp2Result6 = RTCConnection;
    onGrab(tmp2Result6.castUserId(holderUserId.toString()));
  }
  endControl(endReason) {
    let obj2;
    let str;
    const self = this;
    if (null != this.holdStarted) {
      const _Math = Math;
      const _performance = performance;
      const rounded = Math.round(performance.now() - self.holdStarted);
      const obj = { ptc_session_id: String(self.holderSessionId), guest_user_id: obj2.castUserId(str.toString()) };
      const merged = Object.assign(self.analytics);
      const _String = String;
      obj2 = RTCConnection;
      const obj4 = { reason: endReason };
      str = self.holderUserId;
      const obj3 = PtcAnalytics;
      obj3.trackPtcAction(obj, "control_released", obj4);
      const obj5 = { duration_ms: rounded, end_reason: endReason };
      const track = AnalyticsUtilsDefault.track;
      const PASS_THE_CONTROLLER_CONTROL_ENDED = AnalyticEvents.PASS_THE_CONTROLLER_CONTROL_ENDED;
      AnalyticsUtilsDefault;
      const merged1 = Object.assign(obj);
      track(PASS_THE_CONTROLLER_CONTROL_ENDED, obj5);
      self.heldMs = self.heldMs + rounded;
      self.holdStarted = null;
    }
  }
  _handleDrop(arg0) {
    const self = this;
    logger = this.logger;
    logger.log("Received drop for session " + arg0);
    if (arg0 === this.holderSessionId) {
      self.endControl("guest_drop");
      self._handleGamepadPlug(self.holderSessionId, false);
      self.holderSessionId = null;
      self.holderUserId = null;
      self.onDrop();
    }
  }
  takeBackController(guest_disconnected) {
    let str = guest_disconnected;
    if (guest_disconnected === undefined) {
      str = "host_take_back";
    }
    const self = this;
    if (null != this.holderSessionId) {
      self.endControl(str);
      const connection = self.connection;
      connection.sendDrop(self.holderSessionId);
      self._handleGamepadPlug(self.holderSessionId, false);
      self.holderSessionId = null;
      self.holderUserId = null;
      self.onDrop();
    }
  }
  _handleKey(arg0, keycode, down) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const obj = { message: "inject_key_event", keycode, down };
      hook.sendCommand(JSON.stringify(obj));
    }
  }
  _handleMouseButton(arg0, which, down) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const obj = { message: "inject_mousebutton_event", which, down };
      hook.sendCommand(JSON.stringify(obj));
    }
  }
  _handleMouseMove(arg0, x, y) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const point = { message: "inject_mousemove_event", x, y };
      hook.sendCommand(JSON.stringify(point));
    }
  }
  _handleMouseWheel(arg0, delta) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const obj = { message: "inject_mousewheel_event", delta };
      hook.sendCommand(JSON.stringify(obj));
    }
  }
  _handleGamepadPlug(holderSessionId, arg1) {
    const self = this;
    const tmp = null != this.hook && holderSessionId === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      let str = "release_gamepad";
      const sendCommand = hook.sendCommand;
      const _JSON = JSON;
      if (arg1) {
        str = "inject_gamepad";
      }
      const obj = { message: str, index: 0 };
      sendCommand(stringify(obj));
    }
  }
  _handleGamepadButton(arg0, button, down) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const obj = { message: "inject_gamepad_button", index: 0, button, down };
      hook.sendCommand(JSON.stringify(obj));
    }
  }
  _handleGamepadStick(arg0, isLeft, x, y) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const point = { message: "inject_gamepad_stick", index: 0, x, y, isLeft };
      hook.sendCommand(JSON.stringify(point));
    }
  }
  _handleGamepadTrigger(arg0, isLeft, arg2) {
    const self = this;
    const tmp = null != this.hook && arg0 === self.holderSessionId;
    if (tmp) {
      const hook = self.hook;
      const _JSON = JSON;
      const obj = { message: "inject_gamepad_trigger", index: 0, val: arg2, isLeft };
      hook.sendCommand(JSON.stringify(obj));
    }
  }
  markConnectionLost() {
    this.endReason = "connection_lost";
  }
  shutdown(endReason) {
    const self = this;
    if (endReason === undefined) {
      endReason = self.endReason;
    }
    if (!self.ended) {
      self.endControl(endReason);
      const obj2 = { reason: endReason };
      const obj = PtcAnalytics;
      obj.trackPtcAction(self.analytics, "host_disabled", obj2);
      const obj5 = { duration_ms: Math.round(performance.now() - self.started), end_reason: endReason };
      const track = AnalyticsUtilsDefault.track;
      const PASS_THE_CONTROLLER_HOST_SESSION_ENDED = AnalyticEvents.PASS_THE_CONTROLLER_HOST_SESSION_ENDED;
      AnalyticsUtilsDefault;
      const merged = Object.assign(self.analytics);
      const _Math = Math;
      const _performance = performance;
      ({ requests: obj3.request_count, accepted: obj3.accepted_count, heldMs: obj3.guest_held_ms } = self);
      track(PASS_THE_CONTROLLER_HOST_SESSION_ENDED, obj5);
      self.ended = true;
    }
    if (null != self.holderSessionId) {
      const connection = self.connection;
      connection.sendDrop(self.holderSessionId);
    }
    const connection2 = self.connection;
    connection2.setHosting(false);
    const connection3 = self.connection;
    connection3.off(InputEvent.InputEvent.Key, self.keyHandler);
    const connection4 = self.connection;
    connection4.off(InputEvent.InputEvent.MouseButton, self.mouseButtonHandler);
    const connection5 = self.connection;
    connection5.off(InputEvent.InputEvent.MouseMove, self.mouseMoveHandler);
    const connection6 = self.connection;
    connection6.off(InputEvent.InputEvent.MouseWheel, self.mouseWheelHandler);
    const connection7 = self.connection;
    connection7.off(InputEvent.InputEvent.ControllerPlug, self.gamepadPlugHandler);
    const connection8 = self.connection;
    connection8.off(InputEvent.InputEvent.ControllerButton, self.gamepadButtonHandler);
    const connection9 = self.connection;
    connection9.off(InputEvent.InputEvent.ControllerStick, self.gamepadStickHandler);
    const connection10 = self.connection;
    connection10.off(InputEvent.InputEvent.ControllerTrigger, self.gamepadTriggerHandler);
    const connection11 = self.connection;
    connection11.off(InputEvent.InputEvent.Grab, self.grabHandler);
    const connection12 = self.connection;
    connection12.off(InputEvent.InputEvent.Drop, self.dropHandler);
    if (null != self.hook) {
      const hook = self.hook;
      const _JSON = JSON;
      hook.sendCommand(JSON.stringify({ message: "inject_input", inject: false }));
      const hook2 = self.hook;
      hook2.destroy();
      self.hook = null;
    }
  }
}
const prototype = InputHost.prototype;

export default InputHost;
