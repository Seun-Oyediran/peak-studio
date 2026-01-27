// precision mediump float;

uniform sampler2D uTexture;
uniform float uTime;
uniform float uFlipped;
uniform vec2 uImageResolution;
uniform vec2 uCardSize;

varying vec2 vUv;
varying float vSmoothProgress;
// varying vec2 relativeUv;

vec2 CoverUV(vec2 u, vec2 s, vec2 i) {
  float rs = s.x / s.y; // Aspect screen size
  float ri = i.x / i.y; // Aspect image size
  vec2 st = rs < ri ? vec2(i.x * s.y / i.y, s.y) : vec2(s.x, i.y * s.x / i.x); // New st
  vec2 o = (rs < ri ? vec2((st.x - s.x) / 2.0, 0.0) : vec2(0.0, (st.y - s.y) / 2.0)) / st; // Offset
  return u * s / st + o;
}

void main() {
  // Apply cover UV fitting first
  vec2 coverUv = CoverUV(vUv, uCardSize, uImageResolution);

  // Flip the UV coordinates AFTER cover fitting for consistency
  vec2 flippedCoverUv = vec2(1.0 - vUv.x, vUv.y);

  // Select the appropriate UV based on uFlipped
  vec2 finalUv = uFlipped == 0.0 ? vUv : flippedCoverUv;

  // Sample texture once with the selected UV
  vec3 color = texture2D(uTexture, finalUv).rgb;

  gl_FragColor = vec4(color, 1.0);
}
