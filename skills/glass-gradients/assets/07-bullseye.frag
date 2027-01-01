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
    float band = .18*sin(3.9*uv.x + .35*uTime) - .18*abs(uv.x-.43);
    float h = uv.y + band;
    vec3 c = mix(vec3(.105,.012,.14),vec3(.75,.075,.061),smoothstep(-.04,.37,h));
    c = mix(c,vec3(1,.53,.024),smoothstep(.26,.66,h));
    c = mix(c,vec3(1,.92,.69),smoothstep(.59,.99,h));
    float light = 1.0-smoothstep(.0,.54,length(uv-vec2(.86,.62)));
    return mix(c,vec3(1,.97,.84),light*.82);
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float pitch = max(1.0,min(uResolution.x,uResolution.y)*uScale/15.0);
    vec2 p = (gl_FragCoord.xy-uResolution*vec2(.44,.46))/pitch;
    float dist = length(p);
    vec2 dir = p/max(dist,.001);
    float x = fract(dist+.5)*2.0-1.0;
    float r = uRelief*smoothstep(1.5,5.0,pitch);
    float slope = x * (.53+.47*x*x);
    vec3 c = lightField(uv + .126*dir*slope*r);
    float sun = dot(dir,vec2(-.67,.74));
    float rim = exp(-62.0*(x+.70)*(x+.70));
    c *= 1.0 + r*(.39*sun*slope - .14*x*x);
    c += r*(.082*rim + .055*(1.0-x*x) + .095*rim*sun);
    fragColor = vec4(c,1);
}
