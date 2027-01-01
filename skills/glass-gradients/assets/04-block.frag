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
    float l = .87 - uv.y + .16*sin(4.5*uv.x - .41*uTime + 3.3*uv.y);
    vec3 c = mix(vec3(.025,.11,.85),vec3(.04,.64,1),smoothstep(-.05,.34,l));
    c = mix(c,vec3(.82,.99,.96),smoothstep(.27,.49,l));
    c = mix(c,vec3(1,.87,.26),smoothstep(.42,.56,l));
    return mix(c,vec3(1,.34,.042),smoothstep(.53,.84,l));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float span = max(1.0,min(uResolution.x,uResolution.y)*uScale/3.35);
    vec2 p = (gl_FragCoord.xy-.5*uResolution)/span;
    vec2 q = fract(p+.5)*2.0 - 1.0;
    vec2 corner = abs(q)-.82;
    float sd = length(max(corner,0.0)) + min(max(corner.x,corner.y),0.0) - .145;
    float aa = 2.0/span;
    float inside = 1.0-smoothstep(-aa,aa,sd);
    vec2 n = q * pow(abs(q),vec2(3.0));
    vec2 lens = q*(.065+.028*sin(6.0*q.yx+floor(p+.5))) - .24*n;
    vec3 c = lightField(uv + uRelief*lens);
    float bevel = exp(-abs(sd+.065)*15.0);
    vec2 light = vec2(-.60,.80);
    c += uRelief*(.37*bevel*dot(q,light) + .08*dot(q,light));
    vec3 grout = .55*lightField(uv) + .12;
    fragColor = vec4(mix(c,grout,clamp((1.0-inside)*uRelief,0.0,1.0)),1);
}
