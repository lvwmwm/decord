// Module ID: 8089
// Function ID: 8090
// Dependencies: [17, 8090]
// Exports: default

// Module 8089
import react_native from "react-native" /* 17 */;
import react_native2 from "react-native" /* 8090 */;

let size;

const Platform = react_native.Platform;
let closure_2 = { top: 20, left: 20, right: 20, bottom: 30 };
const NOT_RESPONDER = "NOT_RESPONDER";
const RESPONDER_INACTIVE_PRESS_IN = "RESPONDER_INACTIVE_PRESS_IN";
const RESPONDER_ACTIVE_PRESS_IN = "RESPONDER_ACTIVE_PRESS_IN";
const RESPONDER_ACTIVE_LONG_PRESS_IN = "RESPONDER_ACTIVE_LONG_PRESS_IN";
const ERROR = "ERROR";
let closure_8 = { RESPONDER_ACTIVE_PRESS_OUT: true, RESPONDER_ACTIVE_PRESS_IN: true };
let closure_9 = { RESPONDER_INACTIVE_PRESS_IN: true, RESPONDER_ACTIVE_PRESS_IN: true, RESPONDER_ACTIVE_LONG_PRESS_IN: true };
let closure_10 = { RESPONDER_ACTIVE_LONG_PRESS_IN: true };
const DELAY = "DELAY";
const RESPONDER_GRANT = "RESPONDER_GRANT";
const RESPONDER_RELEASE = "RESPONDER_RELEASE";
const RESPONDER_TERMINATED = "RESPONDER_TERMINATED";
const ENTER_PRESS_RECT = "ENTER_PRESS_RECT";
const LEAVE_PRESS_RECT = "LEAVE_PRESS_RECT";
const LONG_PRESS_DETECTED = "LONG_PRESS_DETECTED";
let closure_18 = { NOT_RESPONDER: { DELAY: "ERROR", RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_RELEASE: "ERROR", RESPONDER_TERMINATED: "ERROR", ENTER_PRESS_RECT: "ERROR", LEAVE_PRESS_RECT: "ERROR", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_INACTIVE_PRESS_IN: { DELAY: "RESPONDER_ACTIVE_PRESS_IN", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_INACTIVE_PRESS_OUT: { DELAY: "RESPONDER_ACTIVE_PRESS_OUT", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_ACTIVE_PRESS_IN: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN" }, RESPONDER_ACTIVE_PRESS_OUT: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_ACTIVE_LONG_PRESS_IN: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN" }, RESPONDER_ACTIVE_LONG_PRESS_OUT: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, ERROR: { DELAY: "NOT_RESPONDER", RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "NOT_RESPONDER", LEAVE_PRESS_RECT: "NOT_RESPONDER", LONG_PRESS_DETECTED: "NOT_RESPONDER" } };
function extractSingleTouch(arg0) {

}
function isMeasurable(arg0) {

}
let pressInLocation = {
  componentWillUnmount() {
    const self = this;
    if (this.touchableDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.touchableDelayTimeout);
    }
    if (self.longPressDelayTimeout) {
      const _clearTimeout2 = clearTimeout;
      clearTimeout(self.longPressDelayTimeout);
    }
    if (self.pressOutDelayTimeout) {
      const _clearTimeout3 = clearTimeout;
      clearTimeout(self.pressOutDelayTimeout);
    }
  },
  touchableGetInitialState() {
    return { touchable: { touchState: "t", responderID: 0 } };
  },
  touchableHandleStartShouldSetResponder(arg0) {
    let result;
    const onStartShouldSetResponder = this.props.onStartShouldSetResponder;
    if (onStartShouldSetResponder) {
      result = onStartShouldSetResponder(arg0);
    } else {
      result = !tmp.props.disabled;
    }
    return result;
  },
  touchableHandleResponderTerminationRequest(arg0) {
    let result;
    const onResponderTerminationRequest = this.props.onResponderTerminationRequest;
    if (onResponderTerminationRequest) {
      result = onResponderTerminationRequest(arg0);
    } else {
      result = !tmp.props.rejectResponderTermination;
    }
    return result;
  },
  touchableLongPressCancelsPress() {
    return true;
  },
  touchableHandleResponderGrant(currentTarget) {
    const self = this;
    let closure_0 = currentTarget;
    const onResponderGrant = this.props.onResponderGrant;
    if (onResponderGrant) {
      return onResponderGrant(currentTarget);
    } else {
      currentTarget = currentTarget.currentTarget;
      currentTarget.persist();
      if (self.pressOutDelayTimeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self.pressOutDelayTimeout);
      }
      self.pressOutDelayTimeout = null;
      self.state.touchable.touchState = NOT_RESPONDER;
      self.state.touchable.responderID = currentTarget;
      self._receiveSignal(RESPONDER_GRANT, currentTarget);
      const _Math = Math;
      const bound = Math.max(self.touchableGetHighlightDelayMS(), 0);
      const _isNaN = isNaN;
      let num2 = 130;
      if (!isNaN(bound)) {
        num2 = bound;
      }
      if (0 !== num2) {
        const _setTimeout = setTimeout;
        self.touchableDelayTimeout = setTimeout(() => self._handleDelay(closure_0), num2);
      } else {
        self._handleDelay(currentTarget);
      }
      const _Math2 = Math;
      const bound1 = Math.max(self.touchableGetLongPressDelayMS(), 10);
      const _isNaN2 = isNaN;
      let num4 = 370;
      if (!isNaN(bound1)) {
        num4 = bound1;
      }
      const _setTimeout2 = setTimeout;
      self.longPressDelayTimeout = setTimeout(() => self._handleLongDelay(closure_0), num4 + num2);
    }
  },
  touchableHandleResponderRelease(arg0) {
    const self = this;
    const onResponderRelease = this.props.onResponderRelease;
    if (onResponderRelease) {
      return onResponderRelease(arg0);
    } else {
      self.pressInLocation = null;
      self._receiveSignal(RESPONDER_RELEASE, arg0);
    }
  },
  touchableHandleResponderTerminate(arg0) {
    const self = this;
    const onResponderTerminate = this.props.onResponderTerminate;
    if (onResponderTerminate) {
      return onResponderTerminate(arg0);
    } else {
      self.pressInLocation = null;
      self._receiveSignal(RESPONDER_TERMINATED, arg0);
    }
  },
  touchableHandleResponderMove(nativeEvent) {
    let changedTouches;
    let dimensionsOnActivate;
    let positionOnActivate;
    let touches;
    const self = this;
    const onResponderMove = this.props.onResponderMove;
    if (onResponderMove) {
      return onResponderMove(nativeEvent);
    } else {
      ({ positionOnActivate, dimensionsOnActivate } = self.state.touchable);
      if (positionOnActivate) {
        if (dimensionsOnActivate) {
          const rect = self.touchableGetPressRectOffset();
          let num = rect.left;
          if (num == null) {
            num = 20;
          }
          let num2 = rect.top;
          if (num2 == null) {
            num2 = 20;
          }
          let num3 = rect.right;
          if (num3 == null) {
            num3 = 20;
          }
          let num4 = rect.bottom;
          if (num4 == null) {
            num4 = 20;
          }
          const rect2 = self.touchableGetHitSlop();
          let sum3 = num4;
          let tmp3 = num3;
          let tmp4 = num2;
          let tmp5 = num;
          if (rect2) {
            let num5 = rect2.top;
            const sum = num + (rect2.left || 0);
            if (!num5) {
              num5 = 0;
            }
            let num6 = rect2.right;
            const sum1 = num2 + num5;
            if (!num6) {
              num6 = 0;
            }
            let num7 = rect2.bottom;
            const sum2 = num3 + num6;
            if (!num7) {
              num7 = 0;
            }
            sum3 = num4 + num7;
            tmp3 = sum2;
            tmp4 = sum1;
            tmp5 = sum;
          }
          nativeEvent = nativeEvent.nativeEvent;
          if (typeof extractSingleTouch === "function") {
            ({ touches, changedTouches } = nativeEvent);
            const tmp12 = changedTouches && changedTouches.length > 0;
            if (!(touches && touches.length > 0)) {
              let first;
              if (tmp12) {
                first = changedTouches[0];
              }
              if (self.pressInLocation) {
                if (self._getDistanceBetweenPoints(first && first.pageX, first && first.pageY, self.pressInLocation.pageX, self.pressInLocation.pageY) > 10) {
                  const result = self._cancelLongPressDelayTimeout();
                }
              }
              if ((first && first.pageX) > positionOnActivate.left - tmp5) {
                if ((first && first.pageY) > positionOnActivate.top - tmp4) {
                  if ((first && first.pageX) < positionOnActivate.left + dimensionsOnActivate.width + tmp3) {
                    if ((first && first.pageY) < positionOnActivate.top + dimensionsOnActivate.height + sum3) {
                      const touchState = self.state.touchable.touchState;
                      self._receiveSignal(ENTER_PRESS_RECT, nativeEvent);
                      const tmp25 = self.state.touchable.touchState === RESPONDER_INACTIVE_PRESS_IN && touchState !== RESPONDER_INACTIVE_PRESS_IN;
                      if (tmp25) {
                        const result1 = self._cancelLongPressDelayTimeout();
                      }
                    }
                  }
                }
              }
              const result2 = self._cancelLongPressDelayTimeout();
              self._receiveSignal(LEAVE_PRESS_RECT, nativeEvent);
            }
            if (touches && touches.length > 0) {
              nativeEvent = touches[0];
            }
            first = nativeEvent;
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
      }
    }
  },
  touchableHandleFocus(arg0) {
    if (this.props.onFocus) {
      const props = tmp.props;
      props.onFocus(arg0);
    }
  },
  touchableHandleBlur(arg0) {
    if (this.props.onBlur) {
      const props = tmp.props;
      props.onBlur(arg0);
    }
  },
  touchableHandlePress(arg0) {
    const onPress = this.props.onPress;
    if (onPress) {
      onPress(arg0);
    }
  },
  touchableHandleActivePressIn(arg0) {
    const onPressIn = this.props.onPressIn;
    if (onPressIn) {
      onPressIn(arg0);
    }
  },
  touchableHandleActivePressOut(arg0) {
    const onPressOut = this.props.onPressOut;
    if (onPressOut) {
      onPressOut(arg0);
    }
  },
  touchableHandleLongPress(arg0) {
    const onLongPress = this.props.onLongPress;
    if (onLongPress) {
      onLongPress(arg0);
    }
  },
  touchableGetPressRectOffset() {
    return this.props.pressRetentionOffset || closure_2;
  },
  touchableGetHitSlop() {
    return this.props.hitSlop;
  },
  touchableGetHighlightDelayMS() {
    return this.props.delayPressIn || 0;
  },
  touchableGetLongPressDelayMS() {
    let num = this.props.delayLongPress;
    let num2 = 0;
    if (0 !== num) {
      if (!num) {
        num = 500;
      }
      num2 = num;
    }
    return num2;
  },
  touchableGetPressOutDelayMS() {
    return this.props.delayPressOut || 0;
  },
  _remeasureMetricsOnActivation() {
    const self = this;
    const responderID = this.state.touchable.responderID;
    if (null != responderID) {
      if (typeof isMeasurable === "function") {
        const tmp = null != responderID && typeof responderID === "object" && typeof responderID.measure === "function";
        if (tmp) {
          responderID.measure(self._handleQueryLayout);
        } else {
          const root = self.root;
          if (typeof tmp5 === "function") {
            const tmp2 = null != root && typeof root === "object" && typeof root.measure === "function";
            if (tmp2) {
              const root2 = self.root;
              root2.measure(self._handleQueryLayout);
            }
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  },
  _handleQueryLayout(arg0, arg1, width, height, left, top) {
    const tmp = arg0 || arg1 || width || height || left || top;
    if (tmp) {
      const self = this;
      const rect = { left, top };
      this.state.touchable.positionOnActivate = rect;
      size = { width, height };
      this.state.touchable.dimensionsOnActivate = size;
    }
  },
  _handleDelay(arg0) {
    this.touchableDelayTimeout = null;
    this._receiveSignal(DELAY, arg0);
  },
  _handleLongDelay(arg0) {
    const self = this;
    this.longPressDelayTimeout = null;
    const touchState = this.state.touchable.touchState;
    const tmp = touchState !== RESPONDER_ACTIVE_PRESS_IN && touchState !== RESPONDER_ACTIVE_LONG_PRESS_IN;
    if (!tmp) {
      self._receiveSignal(LONG_PRESS_DETECTED, arg0);
    }
  },
  _receiveSignal(arg0, arg1) {
    const self = this;
    const touchState = this.state.touchable.touchState;
    let tmp = touchState;
    const responderID = this.state.touchable.responderID;
    if (touchState) {
      tmp = closure_18[touchState][arg0];
    }
    if (responderID) {
      if (tmp) {
        if (tmp === ERROR) {
          const _Error2 = Error;
          const _HermesInternal2 = HermesInternal;
          const self4 = this;
          const self5 = this;
          const error = new Error("Cannot transition from `" + touchState + "` with signal `" + arg0 + "` for responder");
          throw error;
        } else if (touchState !== tmp) {
          const result = self._performSideEffectsForTransition(touchState, tmp, arg0, arg1);
          self.state.touchable.touchState = tmp;
        }
      } else {
        const _Error = Error;
        const _HermesInternal = HermesInternal;
        const self2 = this;
        const self3 = this;
        const error1 = new Error("Unrecognized signal `" + arg0 + "` or state `" + touchState + "` for responder");
        throw error1;
      }
    }
  },
  _cancelLongPressDelayTimeout() {
    const self = this;
    if (this.longPressDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.longPressDelayTimeout);
    }
    self.longPressDelayTimeout = null;
  },
  _isHighlight(arg0) {
    return arg0 === RESPONDER_ACTIVE_PRESS_IN || arg0 === RESPONDER_ACTIVE_LONG_PRESS_IN;
  },
  _savePressInLocation(nativeEvent) {
    let changedTouches;
    let tmp4;
    let tmp5;
    let tmp6;
    let tmp7;
    let touches;
    nativeEvent = nativeEvent.nativeEvent;
    if (typeof extractSingleTouch === "function") {
      ({ touches, changedTouches } = nativeEvent);
      const tmp2 = changedTouches && changedTouches.length > 0;
      if (!(touches && touches.length > 0)) {
        let first;
        if (tmp2) {
          first = changedTouches[0];
        }
        const self = this;
        pressInLocation = { pageX: tmp4, pageY: tmp5, locationX: tmp6, locationY: tmp7 };
        tmp4 = first && first.pageX;
        tmp5 = first && first.pageY;
        tmp6 = first && first.locationX;
        tmp7 = first && first.locationY;
        this.pressInLocation = pressInLocation;
      }
      if (touches && touches.length > 0) {
        nativeEvent = touches[0];
      }
      first = nativeEvent;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  },
  _getDistanceBetweenPoints(arg0, arg1, arg2, arg3) {
    const diff = arg0 - arg2;
    const diff1 = arg1 - arg3;
    return Math.sqrt(diff * diff + diff1 * diff1);
  },
  _performSideEffectsForTransition(arg0, arg1, arg2, arg3) {
    const self = this;
    const _isHighlightResult = this._isHighlight(arg0);
    let _isHighlightResult1 = this._isHighlight(arg1);
    const tmp3 = arg2 === RESPONDER_TERMINATED || arg2 === RESPONDER_RELEASE;
    if (tmp3) {
      const result = self._cancelLongPressDelayTimeout();
    }
    let tmp6 = arg0 === NOT_RESPONDER && arg1 === RESPONDER_INACTIVE_PRESS_IN;
    if (!tmp6) {
      tmp6 = !closure_8[arg0] && closure_8[arg1];
    }
    if (tmp6) {
      const result1 = self._remeasureMetricsOnActivation();
    }
    let tmp11 = closure_9[arg0];
    const tmp10 = closure_9;
    if (tmp11) {
      tmp11 = arg2 === LONG_PRESS_DETECTED;
    }
    if (tmp11) {
      const result2 = self.touchableHandleLongPress(arg3);
    }
    if (_isHighlightResult1) {
      if (!_isHighlightResult) {
        self._startHighlight(arg3);
      }
      if (tmp10[arg0]) {
        if (arg2 === RESPONDER_RELEASE) {
          let tmp19 = !tmp32;
          const tmp31 = closure_10;
          if (closure_10[arg0]) {
            tmp19 = self.props.onLongPress && self.touchableLongPressCancelsPress();
            self.props.onLongPress && self.touchableLongPressCancelsPress();
          }
          let tmp21 = !tmp20;
          if (tmp31[arg0]) {
            tmp21 = !tmp19;
          }
          if (tmp21) {
            if (!_isHighlightResult1) {
              _isHighlightResult1 = _isHighlightResult;
            }
            if (!_isHighlightResult1) {
              self._startHighlight(arg3);
              self._endHighlight(arg3);
            }
            if (!self.props.touchSoundDisabled) {
              const obj = react_native2;
              obj.playTouchSound();
            }
            self.touchableHandlePress(arg3);
          }
        }
      }
      if (self.touchableDelayTimeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self.touchableDelayTimeout);
      }
      self.touchableDelayTimeout = null;
    }
    const tmp15 = !_isHighlightResult1 && _isHighlightResult;
    if (tmp15) {
      self._endHighlight(arg3);
    }
  },
  _startHighlight(arg0) {
    this._savePressInLocation(arg0);
    const result = this.touchableHandleActivePressIn(arg0);
  },
  _endHighlight(arg0) {
    const self = this;
    let closure_0 = arg0;
    let result = this.touchableGetPressOutDelayMS();
    if (result) {
      const _setTimeout = setTimeout;
      self.pressOutDelayTimeout = setTimeout(() => {
        const result = self.touchableHandleActivePressOut(closure_0);
      }, result);
    } else {
      const result1 = self.touchableHandleActivePressOut(arg0);
    }
  }
};
let closure_22 = Object.keys(pressInLocation);

export default (self) => {
  for (const item10007 of closure_22) {
    let bindResult;
    let tmp2 = obj[item10007];
    let obj = tmp2;
    if (typeof tmp2 === "function") {
      bindResult = obj.bind(self);
    } else {
      bindResult = tmp2;
    }
    self[item10007] = bindResult;
    continue;
  }
  self.state = { touchable: { touchState: "t", responderID: 0 } };
};
