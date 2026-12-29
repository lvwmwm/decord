// Module ID: 7320
// Function ID: 7321
// Name: GestureObjects
// Dependencies: [7321, 7322, 7323, 7324, 7325, 7326, 7327, 7328, 7329, 7232, 7209]

// Module 7320 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7209 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7232 */;
import TapGesture from "TapGesture" /* 7321 */;
import PanGesture from "PanGesture" /* 7322 */;
import PinchGesture from "PinchGesture" /* 7323 */;
import RotationGesture from "RotationGesture" /* 7324 */;
import FlingGesture from "FlingGesture" /* 7325 */;
import LongPressGesture from "LongPressGesture" /* 7326 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7327 */;
import NativeGesture from "NativeGesture" /* 7328 */;
import ManualGesture from "ManualGesture" /* 7329 */;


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
