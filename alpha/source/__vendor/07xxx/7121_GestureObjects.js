// Module ID: 7121
// Function ID: 7122
// Name: GestureObjects
// Dependencies: [7122, 7123, 7124, 7125, 7126, 7127, 7128, 7129, 7130, 7033, 7010]

// Module 7121 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7010 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7033 */;
import TapGesture from "TapGesture" /* 7122 */;
import PanGesture from "PanGesture" /* 7123 */;
import PinchGesture from "PinchGesture" /* 7124 */;
import RotationGesture from "RotationGesture" /* 7125 */;
import FlingGesture from "FlingGesture" /* 7126 */;
import LongPressGesture from "LongPressGesture" /* 7127 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7128 */;
import NativeGesture from "NativeGesture" /* 7129 */;
import ManualGesture from "ManualGesture" /* 7130 */;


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
