// Module ID: 7249
// Function ID: 7250
// Name: GestureObjects
// Dependencies: [7250, 7251, 7252, 7253, 7254, 7255, 7256, 7257, 7258, 7161, 7138]

// Module 7249 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7138 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7161 */;
import TapGesture from "TapGesture" /* 7250 */;
import PanGesture from "PanGesture" /* 7251 */;
import PinchGesture from "PinchGesture" /* 7252 */;
import RotationGesture from "RotationGesture" /* 7253 */;
import FlingGesture from "FlingGesture" /* 7254 */;
import LongPressGesture from "LongPressGesture" /* 7255 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7256 */;
import NativeGesture from "NativeGesture" /* 7257 */;
import ManualGesture from "ManualGesture" /* 7258 */;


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
