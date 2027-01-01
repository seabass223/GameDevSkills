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

float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(0.1031, 0.11369, 0.13787));
    q += dot(q, q.yzx + 19.19);
    return fract((q.x + q.y) * q.z);
}

float noise2(vec2 p) {
    vec2 i = floor(p), w = fract(p);
    w = w*w*(3.0 - 2.0*w);
    return mix(mix(hash(i), hash(i + vec2(1,0)), w.x),
               mix(hash(i + vec2(0,1)), hash(i + 1.0), w.x), w.y);
}

vec3 lightField(vec2 uv) {
    float h = uv.y + .116*cos(uv.x*4.4-.29*uTime);
    vec3 c = mix(vec3(1,.15,.064),vec3(1,.73,.69),smoothstep(.02,.25,h));
    c = mix(c,vec3(.41,.52,1),smoothstep(.17,.40,h));
    c = mix(c,vec3(.125,.13,.62),smoothstep(.32,.65,h));
    c = mix(c,vec3(.019,.015,.095),smoothstep(.52,.78,h));
    float beam = exp(-50.0*pow(abs(uv.x-.63-.17*uv.y),2.0));
    return c + vec3(.43,.53,.62)*beam*(1.0-smoothstep(.20,.68,h));
}

float trails(vec2 p) {
    p.x += .53*sin(.71*p.y + .14*p.x);
    return .67*noise2(p) + .33*noise2(p*vec2(2.1,1.59) + 32.0);
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float span = max(1.0,min(uResolution.x,uResolution.y)*uScale/54.0);
    vec2 p = gl_FragCoord.xy / (span*vec2(1.0,10.0));
    p.y += .58*uTime;
    float dx = trails(p+vec2(.19,0)) - trails(p-vec2(.19,0));
    float dy = trails(p+vec2(0,.21)) - trails(p-vec2(0,.21));
    float r = uRelief*smoothstep(.5,2.4,span);
    vec3 c = lightField(uv + r*vec2(.22*dx,.31*dy));
    float glint = smoothstep(.16,.37,dx+.35*dy);
    c += r*(.34*glint + .39*dx) * (.19+c.b);
    fragColor = vec4(c,1);
}
