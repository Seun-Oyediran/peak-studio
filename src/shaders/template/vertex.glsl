uniform float uTime;
uniform float uProgress;

varying vec2 vUv;
varying vec2 relativeUv;
varying float vSmoothProgress;

float PI = 3.141592653589793;

mat3 rotationMatrixXYZ(vec3 r) {
  float cx = cos(r.x);
  float sx = sin(r.x);
  float cy = cos(r.y);
  float sy = sin(r.y);
  float cz = cos(r.z);
  float sz = sin(r.z);

  return mat3(cy * cz, cy * sz, -sy, sx * sy * cz - cx * sz, sx * sy * sz + cx * cz, sx * cy, cx * sy * cz + sx * sz, cx * sy * sz - sx * cz, cx * cy);
}

vec3 rotate3D(vec3 p, vec3 euler) {
  return rotationMatrixXYZ(euler) * p;
}

vec3 uPosition = vec3(0.0, 0.0, 1.0);

void main() {

  vec3 pos = position;

  vec3 centerOffset = vec3(0.0, 0.0, 0.5);
  float progress = fract(uProgress);
  if(progress == 0.0 && uProgress >= 1.0)
    progress = 1.0;
  float count = ceil(uProgress / 1.0);

  float smoothProgress = (progress - 0.3 * pow(uv.x, 1.0)) / 0.7;
  smoothProgress = clamp(smoothProgress, 0.0, 1.0);
  pos -= centerOffset;
  pos = rotate3D(pos, vec3(0.0, smoothProgress * PI * 1.0, 0.0));
  pos += centerOffset;

  // pos = mix(pos, pos + vec3(0.0, 0.0, 3.5), smoothProgress);

  // pos -= uPosition;
  // pos += mix(uPosition, vec3(0.0), uProgress);
  pos = mix(pos, pos + (-uPosition), pow(smoothProgress, 16.0));
  // pos.z = mix(pos.z, pos.z - 0.0, smoothProgress);

  vec4 modelPosition = modelMatrix * vec4(vec3(pos), 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;

  vec4 projectionPosition = projectionMatrix * viewPosition;

  gl_Position = projectionPosition;

  vUv = uv;
  vSmoothProgress = smoothProgress;
  // relativeUv = vec2(normalizedPosX, normalizedPosY);
}
