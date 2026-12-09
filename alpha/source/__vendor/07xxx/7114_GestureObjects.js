// Module ID: 7114
// Function ID: 7115
// Name: GestureObjects
// Dependencies: [7115, 7116, 7117, 7118, 7119, 7120, 7121, 7122, 7123, 7026, 7003]

// Module 7114 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7003 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7026 */;
import TapGesture from "TapGesture" /* 7115 */;
import PanGesture from "PanGesture" /* 7116 */;
import PinchGesture from "PinchGesture" /* 7117 */;
import RotationGesture from "RotationGesture" /* 7118 */;
import FlingGesture from "FlingGesture" /* 7119 */;
import LongPressGesture from "LongPressGesture" /* 7120 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7121 */;
import NativeGesture from "NativeGesture" /* 7122 */;
import ManualGesture from "ManualGesture" /* 7123 */;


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
