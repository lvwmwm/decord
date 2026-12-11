// Module ID: 7148
// Function ID: 7149
// Name: GestureObjects
// Dependencies: [7149, 7150, 7151, 7152, 7153, 7154, 7155, 7156, 7157, 7060, 7037]

// Module 7148 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7037 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7060 */;
import TapGesture from "TapGesture" /* 7149 */;
import PanGesture from "PanGesture" /* 7150 */;
import PinchGesture from "PinchGesture" /* 7151 */;
import RotationGesture from "RotationGesture" /* 7152 */;
import FlingGesture from "FlingGesture" /* 7153 */;
import LongPressGesture from "LongPressGesture" /* 7154 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7155 */;
import NativeGesture from "NativeGesture" /* 7156 */;
import ManualGesture from "ManualGesture" /* 7157 */;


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
