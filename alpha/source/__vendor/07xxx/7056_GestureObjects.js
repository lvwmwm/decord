// Module ID: 7056
// Function ID: 7057
// Name: GestureObjects
// Dependencies: [7057, 7058, 7059, 7060, 7061, 7062, 7063, 7064, 7065, 6968, 6945]

// Module 7056 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 6945 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 6968 */;
import TapGesture from "TapGesture" /* 7057 */;
import PanGesture from "PanGesture" /* 7058 */;
import PinchGesture from "PinchGesture" /* 7059 */;
import RotationGesture from "RotationGesture" /* 7060 */;
import FlingGesture from "FlingGesture" /* 7061 */;
import LongPressGesture from "LongPressGesture" /* 7062 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7063 */;
import NativeGesture from "NativeGesture" /* 7064 */;
import ManualGesture from "ManualGesture" /* 7065 */;


export const GestureObjects = {
  Tap() {
    const tapGesture = new TapGesture.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new PanGesture.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new PinchGesture.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new RotationGesture.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new FlingGesture.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new LongPressGesture.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new ForceTouchGesture.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new NativeGesture.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new ManualGesture.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new hoverGestureHandlerProps.HoverGesture();
    return hoverGesture;
  },
  Race() {
    const items = [...arguments];
    return ComposedGesture.ComposedGesture(...items);
  },
  Simultaneous() {
    const items = [...arguments];
    return ComposedGesture.SimultaneousGesture(...items);
  },
  Exclusive() {
    const items = [...arguments];
    return ComposedGesture.ExclusiveGesture(...items);
  }
};
