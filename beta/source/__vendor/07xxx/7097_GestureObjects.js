// Module ID: 7097
// Function ID: 7098
// Name: GestureObjects
// Dependencies: [7098, 7099, 7100, 7101, 7102, 7103, 7104, 7105, 7106, 7009, 6986]

// Module 7097 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 6986 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7009 */;
import TapGesture from "TapGesture" /* 7098 */;
import PanGesture from "PanGesture" /* 7099 */;
import PinchGesture from "PinchGesture" /* 7100 */;
import RotationGesture from "RotationGesture" /* 7101 */;
import FlingGesture from "FlingGesture" /* 7102 */;
import LongPressGesture from "LongPressGesture" /* 7103 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7104 */;
import NativeGesture from "NativeGesture" /* 7105 */;
import ManualGesture from "ManualGesture" /* 7106 */;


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
