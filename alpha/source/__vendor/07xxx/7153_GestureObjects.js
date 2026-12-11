// Module ID: 7153
// Function ID: 7154
// Name: GestureObjects
// Dependencies: [7154, 7155, 7156, 7157, 7158, 7159, 7160, 7161, 7162, 7065, 7042]

// Module 7153 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7042 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7065 */;
import TapGesture from "TapGesture" /* 7154 */;
import PanGesture from "PanGesture" /* 7155 */;
import PinchGesture from "PinchGesture" /* 7156 */;
import RotationGesture from "RotationGesture" /* 7157 */;
import FlingGesture from "FlingGesture" /* 7158 */;
import LongPressGesture from "LongPressGesture" /* 7159 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7160 */;
import NativeGesture from "NativeGesture" /* 7161 */;
import ManualGesture from "ManualGesture" /* 7162 */;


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
