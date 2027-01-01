#version 300 es
// SPDX-License-Identifier: Apache-2.0
// Visual inspiration: Areesha Fatima (@areeshhaa)
// https://x.com/areeshhaa/status/2137552043342701037
precision highp float;

uniform vec2 uResolution; // drawing buffer in pixels
uniform float uTime;      // seconds, freeze at 0 for a still
uniform float uScale;     // pattern size, 1 by default
uniform float uRelief;    // 0 for plain light, 1 for full glass
out vec4 fragColor;

vec3 lightField(vec2 uv) {
    vec2 v = uv - vec2(.52 + .19*sin(uTime*.31), .14);
    float glow = 1.16 - length(v * vec2(1.25, 1.37)) + .09*cos(uv.x*6.0 + uTime*.24);
    vec3 c = mix(vec3(.016,.023,.07), vec3(.025,.22,.56), smoothstep(.12,.59,glow));
    c = mix(c, vec3(.31,.79,1), smoothstep(.48,.79,glow));
    c = mix(c, vec3(1,.89,.78), smoothstep(.67,.88,glow));
    return mix(c, vec3(1,.18,.18), smoothstep(.82,1.06,glow));
}

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float pitch = min(uResolution.x,uResolution.y) * uScale / 23.0;
    float phase = (gl_FragCoord.x - .5*uResolution.x) / max(1.0, pitch);
    float x = fract(phase + .5)*2.0 - 1.0;
    float lens = x * inversesqrt(1.09 - x*x);
    float r = uRelief * smoothstep(1.5, 5.0, pitch);
    // A cylindrical section concentrates light on one shoulder of each flute.
    vec3 c = lightField(uv + r * vec2(.087*lens, .032*x*x));
    float line = exp(-72.0*(x+.64)*(x+.64));
    c *= 1.0 - .34*r*pow(abs(x),3.0);
    c += r * (.17*line + .04*(1.0-x*x)) * (.19 + c.b);
    fragColor = vec4(c,1);
}
