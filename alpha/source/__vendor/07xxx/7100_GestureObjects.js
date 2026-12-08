// Module ID: 7100
// Function ID: 7101
// Name: GestureObjects
// Dependencies: [7101, 7102, 7103, 7104, 7105, 7106, 7107, 7108, 7109, 7012, 6989]

// Module 7100 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 6989 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7012 */;
import TapGesture from "TapGesture" /* 7101 */;
import PanGesture from "PanGesture" /* 7102 */;
import PinchGesture from "PinchGesture" /* 7103 */;
import RotationGesture from "RotationGesture" /* 7104 */;
import FlingGesture from "FlingGesture" /* 7105 */;
import LongPressGesture from "LongPressGesture" /* 7106 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7107 */;
import NativeGesture from "NativeGesture" /* 7108 */;
import ManualGesture from "ManualGesture" /* 7109 */;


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
