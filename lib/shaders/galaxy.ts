export const galaxyVertex = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aBright;
  varying vec3 vColor;
  varying float vBright;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uRotateScale;

  void main() {
    vec3 p = position;
    float r = length(p.xz);
    // differential rotation: inner spins faster
    float angle = uTime * uRotateScale * (0.06 + 0.18 / (r + 1.0));
    float c = cos(angle); float s = sin(angle);
    p.xz = mat2(c, -s, s, c) * p.xz;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float bright = 1.0 + aBright * 1.8;
    gl_PointSize = aSize * uPixelRatio * (320.0 / -mv.z) * bright;
    vColor = aColor;
    vBright = bright;
  }
`;

export const galaxyFragment = /* glsl */ `
  precision highp float;
  varying vec3 vColor;
  varying float vBright;
  uniform sampler2D uTex;
  void main() {
    vec4 t = texture2D(uTex, gl_PointCoord);
    if (t.a < 0.02) discard;
    vec3 col = vColor * vBright;
    gl_FragColor = vec4(col, t.a);
  }
`;

// Soft glow sphere (Fresnel) for galactic core
export const coreGlowVertex = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const coreGlowFragment = /* glsl */ `
  precision highp float;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float f = pow(1.0 - max(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0), 2.2);
    float pulse = 1.0 + 0.07 * sin(uTime * 0.5);
    gl_FragColor = vec4(uColor * pulse, f * uOpacity);
  }
`;
