/** True when the browser can create a WebGL context (some embedded or locked-down browsers cannot). */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && canvas.getContext("webgl2")) || !!canvas.getContext("webgl");
  } catch {
    return false;
  }
}
