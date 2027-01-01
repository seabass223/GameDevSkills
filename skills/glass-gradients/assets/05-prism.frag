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
    float h = uv.y + .12*sin(uv.x*4.6+uTime*.31) - .08*uv.x;
    vec3 c = mix(vec3(1,.65,.035),vec3(.91,.14,.022),smoothstep(.0,.46,h));
    c = mix(c,vec3(1,.79,.055),smoothstep(.45,.72,h));
    c = mix(c,vec3(1,.99,.88),smoothstep(.65,.84,h));
    return mix(c,vec3(.43,.78,1),smoothstep(.8,1.08,h));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float pitch = max(1.0,min(uResolution.x,uResolution.y)*uScale/5.8);
    vec2 p = (gl_FragCoord.xy-.5*uResolution)/pitch;
    // Shear the unit square into a diamond and split it along its diagonals.
    vec2 q = fract(vec2(p.x+.68*p.y,p.x-.68*p.y)) - .5;
    vec2 d = vec2(q.x+q.y,q.x-q.y);
    float r = uRelief*smoothstep(2.0,6.0,pitch);
    vec2 facet = smoothstep(vec2(-.85/pitch),vec2(.85/pitch),d)*2.0-1.0;
    float rim = abs(d.x)+abs(d.y);
    vec2 shift = facet*vec2(.036,.077) - d*.105;
    vec3 c = lightField(uv + r*shift);
    float shine = dot(facet,vec2(-.105,.14))*(.51+rim);
    c *= 1.0 + r*(shine - .10*rim);
    c += r*vec3(1,.83,.62)*(.095*(1.0-rim) + .16*max(0.0,shine));
    fragColor = vec4(c,1);
}
