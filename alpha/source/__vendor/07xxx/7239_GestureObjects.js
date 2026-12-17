// Module ID: 7239
// Function ID: 7240
// Name: GestureObjects
// Dependencies: [7240, 7241, 7242, 7243, 7244, 7245, 7246, 7247, 7248, 7151, 7128]

// Module 7239 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7128 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7151 */;
import TapGesture from "TapGesture" /* 7240 */;
import PanGesture from "PanGesture" /* 7241 */;
import PinchGesture from "PinchGesture" /* 7242 */;
import RotationGesture from "RotationGesture" /* 7243 */;
import FlingGesture from "FlingGesture" /* 7244 */;
import LongPressGesture from "LongPressGesture" /* 7245 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7246 */;
import NativeGesture from "NativeGesture" /* 7247 */;
import ManualGesture from "ManualGesture" /* 7248 */;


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
