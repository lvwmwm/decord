// Module ID: 15556
// Function ID: 15557
// Name: InputGuest
// Dependencies: [5, 1071, 15553, 3, 15551, 1258, 572, 2]

// Module 15556 (InputGuest)
import LoggerDefault from "Logger" /* 3 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import InputEvent from "InputEvent" /* 15551 */;
import PtcAnalytics from "PtcAnalytics" /* 15553 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c1, closure_2, constants, logger;

const AnalyticEvents = Constants.AnalyticEvents;
const hasOwnProperty = { Escape: 27, Digit0: 48, Digit1: 49, Digit2: 50, Digit3: 51, Digit4: 52, Digit5: 53, Digit6: 54, Digit7: 55, Digit8: 56, Digit9: 57, Minus: 189, Equal: 187, Backspace: 8, Tab: 9, KeyA: 65, KeyB: 66, KeyC: 67, KeyD: 68, KeyE: 69, KeyF: 70, KeyG: 71, KeyH: 72, KeyI: 73, KeyJ: 74, KeyK: 75, KeyL: 76, KeyM: 77, KeyN: 78, KeyO: 79, KeyP: 80, KeyQ: 81, KeyR: 82, KeyS: 83, KeyT: 84, KeyU: 85, KeyV: 86, KeyW: 87, KeyX: 88, KeyY: 89, KeyZ: 90, BracketLeft: 219, BracketRight: 221, Enter: 13, ControlLeft: 162, ControlRight: 163, Semicolon: 186, Quote: 222, Backquote: 192, ShiftLeft: 160, ShiftRight: 161, Backslash: 220, Comma: 188, Period: 190, Slash: 191, AltLeft: 164, AltRight: 165, Space: 32, CapsLock: 20, F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117, F7: 118, F8: 119, F9: 120, F10: 121, F11: 122, F12: 123, ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39 };
const metroRequire = [12, 13, 14, 15, 8, 9, null, null, 5, 4, 6, 7, 0, 1, 2, 3];
let result = size.fileFinishedImporting("modules/pass_the_controller/InputGuest.tsx");
class InputGuest {
  constructor(connection, _host, _streamKey) {
    const obj = Object.create(new.target.prototype);
    const uint32Array = new Uint32Array(1);
    obj.sessionId = getRandomValues(uint32Array)[0];
    obj.holdStarted = null;
    obj.endReason = "guest_drop";
    obj.resolved = false;
    obj.isMouseCaptured = false;
    obj.isGamepadCaptured = false;
    obj.isShutdown = false;
    obj.gamepadIndex = null;
    obj.gamepadPollInterval = null;
    obj.lastGamepadTimestamp = -1;
    obj.lastButtons = [];
    obj.lastLeftStick = [0, 0];
    obj.lastRightStick = [0, 0];
    obj.lastLeftTrigger = 0;
    obj.lastRightTrigger = 0;
    const obj2 = PtcAnalytics;
    obj.analytics = obj2.ptcContext(_streamKey, "guest", obj.sessionId);
    const obj3 = PtcAnalytics;
    obj3.trackPtcAction(obj.analytics, "grab_requested");
    obj.connection = connection;
    obj._host = _host;
    obj._streamKey = _streamKey;
    obj.hostAsBigInt = BigInt(_host);
    const _handleKeyEvent = obj._handleKeyEvent;
    obj.keyHandler = _handleKeyEvent.bind(obj);
    const _handleMouseEvent = obj._handleMouseEvent;
    obj.mouseHandler = _handleMouseEvent.bind(obj);
    const _handleConnect = obj._handleConnect;
    obj.connectHandler = _handleConnect.bind(obj);
    const _handleGrabAllow = obj._handleGrabAllow;
    obj.grabAllowHandler = _handleGrabAllow.bind(obj);
    const _handleRelease = obj._handleRelease;
    obj.releaseHandler = _handleRelease.bind(obj);
    obj.disconnectHandler = () => obj._dropController(obj.endReason);
    const _handlePointerLockChange = obj._handlePointerLockChange;
    obj.pointerLockChangeHandler = _handlePointerLockChange.bind(obj);
    const _handleGamepadConnected = obj._handleGamepadConnected;
    obj.gamepadConnectedHandler = _handleGamepadConnected.bind(obj);
    const _handleGamepadDisconnected = obj._handleGamepadDisconnected;
    obj.gamepadDisconnectedHandler = _handleGamepadDisconnected.bind(obj);
    const _pollGamepad = obj._pollGamepad;
    obj.gamepadPollHandler = _pollGamepad.bind(obj);
    const tmp3 = LoggerDefault;
    obj.logger = new tmp3("InputGuest(" + _host + ")");
    new tmp3("InputGuest(" + _host + ")");
    connection.on(InputEvent.InputEvent.Connect, obj.connectHandler);
    connection.on(InputEvent.InputEvent.GrabAllow, obj.grabAllowHandler);
    connection.on(InputEvent.InputEvent.Drop, obj.releaseHandler);
    connection.on(InputEvent.InputEvent.Disconnect, obj.disconnectHandler);
    if (connection.isConnected) {
      obj._handleConnect();
    }
    return obj;
  }
  markConnectionLost() {
    this.endReason = "connection_lost";
  }
  _handleConnect() {
    const connection = this.connection;
    connection.sendGrab(this.hostAsBigInt, this.sessionId);
  }
  _handleGrabAllow(arg0) {
    const self = this;
    if (arg0 === this.sessionId) {
      const tmp = self.resolved || self.isShutdown;
      if (!tmp) {
        self.resolved = true;
        const _performance = performance;
        self.holdStarted = performance.now();
        const obj = PtcAnalytics;
        obj.trackPtcAction(self.analytics, "grab_resolved", { outcome: "accepted" });
        const obj2 = PtcAnalytics;
        obj2.trackPtcAction(self.analytics, "control_started");
      }
      const _document = document;
      const listener = document.addEventListener("keydown", self.keyHandler, true);
      const _document2 = document;
      const listener1 = document.addEventListener("keyup", self.keyHandler, true);
      self._captureMouse();
      self._captureGamepad();
    }
  }
  _handleKeyEvent(preventDefault) {
    const self = this;
    preventDefault.preventDefault();
    const result = preventDefault.stopImmediatePropagation();
    if (this.isMouseCaptured) {
      if ("Escape" === preventDefault.code) {
        self._dropController();
      }
    }
    if (null != closure_5[preventDefault.code]) {
      const connection = self.connection;
      connection.sendKey(self.sessionId, tmp3[preventDefault.code], "keydown" === preventDefault.type);
    } else {
      logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.log("Unhandled key code " + preventDefault.code);
    }
  }
  _handleMouseEvent(preventDefault) {
    const self = this;
    preventDefault.preventDefault();
    const result = preventDefault.stopImmediatePropagation();
    if ("mousemove" === preventDefault.type) {
      const connection3 = self.connection;
      connection3.sendMouseMove(self.sessionId, preventDefault.movementX, preventDefault.movementY);
    } else if ("wheel" === preventDefault.type) {
      const connection2 = self.connection;
      const _Math = Math;
      connection2.sendMouseWheel(self.sessionId, Math.round(-120 * preventDefault.deltaY / 100));
    } else {
      const connection = self.connection;
      connection.sendMouseButton(self.sessionId, preventDefault.button, "mousedown" === preventDefault.type);
    }
  }
  _handlePointerLockChange() {
    if (null == document.pointerLockElement) {
      const self = this;
      this.endReason = "pointer_lock_lost";
      this._dropController(this.endReason);
    }
  }
  _captureMouse() {
    const self = this;
    return (async (arg0, value) => {
      let v1;
      if (constants === 2) {
        constants = 3;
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
        let c3;
        try {
          constants = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              constants = 3;
              throw value;
            } else if (arg0 === 2) {
              constants = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_0 = tmp;
              c3 = 1;
              const _document8 = document;
              const body6 = document.body;
              c1 = 3;
              constants = 1;
              const obj4 = { value: body6.requestPointerLock({ unadjustedMovement: true }), done: false };
              return obj4;
            }
          } else if (1 === c1) {
            c3 = 0;
            const obj5 = { stage: "input_capture", reason: "pointer_lock_retry" };
            const track = c1(closure_2[5]).track;
            const PASS_THE_CONTROLLER_ERROR = constants.PASS_THE_CONTROLLER_ERROR;
            const tmp24 = c1(closure_2[5]);
            const merged = Object.assign(closure_128_0.analytics);
            track(PASS_THE_CONTROLLER_ERROR, obj5);
            const _document7 = document;
            const body5 = document.body;
            c1 = 2;
            constants = 1;
            const obj6 = { value: body5.requestPointerLock(), done: false };
            return obj6;
          } else {
            if (2 === c1) {
              if (arg0 === 1) {
                constants = 3;
                throw value;
              } else if (arg0 === 2) {
                constants = 3;
                const obj7 = { value, done: true };
                return obj7;
              }
            } else if (arg0 === 1) {
              constants = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              constants = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
            }
            if (closure_128_0.isShutdown) {
              const _document6 = document;
              document.exitPointerLock();
            } else {
              const _document = document;
              const listener = body.addEventListener("mousedown", closure_128_0.mouseHandler, true);
              const _document2 = document;
              const body2 = document.body;
              const listener1 = body2.addEventListener("mouseup", closure_128_0.mouseHandler, true);
              const _document3 = document;
              const body3 = document.body;
              const listener2 = body3.addEventListener("mousemove", closure_128_0.mouseHandler, true);
              const _document4 = document;
              const body4 = document.body;
              const listener3 = body4.addEventListener("wheel", closure_128_0.mouseHandler, true);
              const _document5 = document;
              const listener4 = document.addEventListener("pointerlockchange", closure_128_0.pointerLockChangeHandler);
              closure_128_0.isMouseCaptured = true;
            }
            constants = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp30) {
          closure_2 = tmp30;
          if (0 === c3) {
            constants = 3;
            throw tmp30;
          } else {
            c1 = 1;
          }
        }
      }
    })();
  }
  _dropController(endReason) {
    let str = endReason;
    if (endReason === undefined) {
      str = "escape";
    }
    const self = this;
    if (this.isMouseCaptured) {
      self.endReason = str;
      self._releaseController();
    }
  }
  _handleRelease(arg0) {
    const self = this;
    if (arg0 === this.sessionId) {
      self.endReason = "remote_drop_unknown";
      self._releaseController();
    }
  }
  _releaseController() {
    const obj = DispatcherDefault;
    const obj2 = { type: "PASS_THE_CONTROLLER_UPDATE", streamKey: this._streamKey, isHost: false, host: this._host, active: false };
    obj.dispatch(obj2);
  }
  _releaseMouse() {
    const self = this;
    if (this.isMouseCaptured) {
      const _document = document;
      const removed = document.removeEventListener("pointerlockchange", self.pointerLockChangeHandler);
      const _document2 = document;
      const removed1 = body.removeEventListener("mousedown", self.mouseHandler, true);
      const _document3 = document;
      const body2 = document.body;
      const removed2 = body2.removeEventListener("mouseup", self.mouseHandler, true);
      const _document4 = document;
      const body3 = document.body;
      const removed3 = body3.removeEventListener("mousemove", self.mouseHandler, true);
      const _document5 = document;
      const body4 = document.body;
      const removed4 = body4.removeEventListener("wheel", self.mouseHandler, true);
      const _document6 = document;
      document.exitPointerLock();
      self.isMouseCaptured = false;
    }
  }
  _captureGamepad() {
    const self = this;
    if (!this.isGamepadCaptured) {
      self.isGamepadCaptured = true;
      const _window = window;
      const listener = window.addEventListener("gamepadconnected", self.gamepadConnectedHandler);
      const _window2 = window;
      const listener1 = window.addEventListener("gamepaddisconnected", self.gamepadDisconnectedHandler);
      self._findGamepad();
    }
  }
  _findGamepad() {
    const gamepads = navigator.getGamepads();
    const iter = gamepads[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if (null != nextResult) {
        if (tmp3.connected) {
          if ("standard" === tmp3.mapping) {
            let self = this;
            let _plugGamepadResult = this._plugGamepad(nextResult);
            iter.return();
          }
        }
      }
      continue;
    }
  }
  _handleGamepadConnected(gamepad) {
    const self = this;
    if (null == this.gamepadIndex) {
      if ("standard" === gamepad.gamepad.mapping) {
        self._plugGamepad(gamepad.gamepad);
      } else {
        logger = self.logger;
        const _HermesInternal = HermesInternal;
        logger.log("Ignoring gamepad " + gamepad.gamepad.id + " with unsupported mapping");
      }
    }
  }
  _handleGamepadDisconnected(gamepad) {
    const self = this;
    if (gamepad.gamepad.index === this.gamepadIndex) {
      self._unplugGamepad();
      self._findGamepad();
    }
  }
  _plugGamepad(gamepad) {
    logger = this.logger;
    logger.log("Forwarding gamepad " + gamepad.id);
    this.gamepadIndex = gamepad.index;
    this.lastGamepadTimestamp = -1;
    this.lastButtons = closure_6.map(() => false);
    this.lastLeftStick = [0, 0];
    this.lastRightStick = [0, 0];
    this.lastLeftTrigger = 0;
    this.lastRightTrigger = 0;
    const connection = this.connection;
    connection.sendControllerPlug(this.sessionId, true);
    this.gamepadPollInterval = setInterval(this.gamepadPollHandler, 8.333333333333334);
    this._pollGamepad();
  }
  _unplugGamepad() {
    const self = this;
    if (null != this.gamepadPollInterval) {
      const _clearInterval = clearInterval;
      clearInterval(self.gamepadPollInterval);
      self.gamepadPollInterval = null;
    }
    self.gamepadIndex = null;
    const connection = self.connection;
    connection.sendControllerPlug(self.sessionId, false);
  }
  _pollGamepad() {
    const self = this;
    if (null != this.gamepadIndex) {
      const _navigator = navigator;
      const tmp20 = navigator.getGamepads()[self.gamepadIndex];
      let closure_0 = tmp20;
      if (null != tmp20) {
        if (tmp20.timestamp !== self.lastGamepadTimestamp) {
          self.lastGamepadTimestamp = tmp20.timestamp;
          const item = closure_6.forEach((item, index) => {
            if (null != item) {
              let flag;
              if (buttons.buttons[index] != null) {
                flag = tmp3.pressed;
              }
              if (flag == null) {
                flag = false;
              }
              if (flag !== self.lastButtons[index]) {
                self.lastButtons[index] = flag;
                const connection = tmp4.connection;
                connection.sendControllerButton(self.sessionId, item, flag);
              }
            }
          });
          let num;
          const _Math16 = Math;
          const max4 = Math.max;
          const _Math17 = Math;
          const min4 = Math.min;
          const _Math18 = Math;
          const round4 = Math.round;
          if (tmp20.buttons[6] != null) {
            num = iter2.value;
          }
          if (num == null) {
            num = 0;
          }
          const max4Result = max4(0, min4(255, round4(255 * num)));
          if (max4Result !== self.lastLeftTrigger) {
            self.lastLeftTrigger = max4Result;
            let connection = self.connection;
            let flag = true;
            const result = connection.sendControllerTrigger(self.sessionId, true, max4Result);
          }
          let num4;
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          if (tmp20.buttons[7] != null) {
            num4 = iter.value;
          }
          if (num4 == null) {
            num4 = 0;
          }
          const maxResult = max(0, min(255, round(255 * num4)));
          if (maxResult !== self.lastRightTrigger) {
            self.lastRightTrigger = maxResult;
            const connection2 = self.connection;
            const result1 = connection2.sendControllerTrigger(self.sessionId, false, maxResult);
          }
          let num5 = tmp20.axes[0];
          const _Math4 = Math;
          const max2 = Math.max;
          const _Math5 = Math;
          const min2 = Math.min;
          const _Math6 = Math;
          const round2 = Math.round;
          if (num5 == null) {
            num5 = 0;
          }
          const max2Result = max2(-32768, min2(32767, round2(32767 * num5)));
          let num8 = tmp20.axes[1];
          if (num8 == null) {
            num8 = 0;
          }
          const _Math7 = Math;
          const _Math8 = Math;
          const _Math9 = Math;
          const bound = Math.max(-32768, Math.min(32767, Math.round(32767 * -num8)));
          const tmp7 = max2Result === self.lastLeftStick[0] && bound === self.lastLeftStick[1];
          if (!tmp7) {
            const items = [max2Result, bound];
            self.lastLeftStick = items;
            const connection3 = self.connection;
            connection3.sendControllerStick(self.sessionId, true, max2Result, bound);
          }
          let num9 = tmp20.axes[2];
          const _Math10 = Math;
          const max3 = Math.max;
          const _Math11 = Math;
          const min3 = Math.min;
          const _Math12 = Math;
          const round3 = Math.round;
          if (num9 == null) {
            num9 = 0;
          }
          const max3Result = max3(-32768, min3(32767, round3(32767 * num9)));
          let num10 = tmp20.axes[3];
          if (num10 == null) {
            num10 = 0;
          }
          const _Math13 = Math;
          const _Math14 = Math;
          const _Math15 = Math;
          const bound1 = Math.max(-32768, Math.min(32767, Math.round(32767 * -num10)));
          const tmp14 = max3Result === self.lastRightStick[0] && bound1 === self.lastRightStick[1];
          if (!tmp14) {
            const items1 = [max3Result, bound1];
            self.lastRightStick = items1;
            const connection4 = self.connection;
            connection4.sendControllerStick(self.sessionId, false, max3Result, bound1);
          }
        }
      }
    }
  }
  _releaseGamepad() {
    const self = this;
    if (this.isGamepadCaptured) {
      const _window = window;
      const removed = window.removeEventListener("gamepadconnected", self.gamepadConnectedHandler);
      const _window2 = window;
      const removed1 = window.removeEventListener("gamepaddisconnected", self.gamepadDisconnectedHandler);
      if (null != self.gamepadIndex) {
        self._unplugGamepad();
      }
      self.isGamepadCaptured = false;
    }
  }
  shutdown() {
    const self = this;
    if (!this.isShutdown) {
      const endReason = self.endReason;
      if (null == self.holdStarted) {
        let str = "rejected_unknown";
        if ("remote_drop_unknown" !== endReason) {
          let str3 = "cancelled";
          if ("connection_lost" === endReason) {
            str3 = "disconnected";
          }
          str = str3;
        }
        const obj2 = { outcome: str };
        const obj = PtcAnalytics;
        obj.trackPtcAction(self.analytics, "grab_resolved", obj2);
      } else {
        const obj4 = { reason: endReason };
        const obj3 = PtcAnalytics;
        obj3.trackPtcAction(self.analytics, "control_released", obj4);
        const obj5 = { duration_ms: Math.round(performance.now() - self.holdStarted), end_reason: endReason };
        const track = AnalyticsUtilsDefault.track;
        const PASS_THE_CONTROLLER_CONTROL_ENDED = AnalyticEvents.PASS_THE_CONTROLLER_CONTROL_ENDED;
        AnalyticsUtilsDefault;
        const merged = Object.assign(self.analytics);
        const _Math = Math;
        const _performance = performance;
        track(PASS_THE_CONTROLLER_CONTROL_ENDED, obj5);
      }
    }
    self.isShutdown = true;
    self._releaseGamepad();
    logger = self.logger;
    logger.log("Sending drop to " + self._host);
    const connection = self.connection;
    connection.sendDrop(self.sessionId);
    self._releaseMouse();
    const removed = document.removeEventListener("keydown", self.keyHandler, true);
    const removed1 = document.removeEventListener("keyup", self.keyHandler, true);
    const connection2 = self.connection;
    connection2.off(InputEvent.InputEvent.Connect, self.connectHandler);
    const connection3 = self.connection;
    connection3.off(InputEvent.InputEvent.GrabAllow, self.grabAllowHandler);
    const connection4 = self.connection;
    connection4.off(InputEvent.InputEvent.Drop, self.releaseHandler);
    const connection5 = self.connection;
    connection5.off(InputEvent.InputEvent.Disconnect, self.disconnectHandler);
  }
}
Object.defineProperty(InputGuest.prototype, "host", {
  get: function host() {
    return this._host;
  },
  set: undefined
});

export default InputGuest;
