# kepi antar lentera 3d, blood + webgpu

prototype lanjutan dari versi 2d pixel buffer. pertanyaan yang diuji: apakah blood enak dipakai sebagai simulation dan scene-building layer untuk game 3d browser, sementara webgpu menangani rasterisasi?

## cara main

buka `dist/index.html` di browser yang mendukung webgpu, misalnya chrome atau edge desktop terbaru. file html mandiri dan wasm blood tertanam sebagai base64.

- bergerak: tombol panah atau wasd
- dash: space, sambil bergerak
- ulang: r
- jeda: p
- layar sentuh: pad arah dan tombol dash

kumpulkan lentera bintang dalam 60 detik. setiap lentera memberi skor dan tambahan waktu 2,5 detik. hindari ubur-ubur, kepi punya 3 nyawa.

## arsitektur

- `src/game.blood`: simulasi 3d, fisika sederhana, kamera target state, animasi prosedural, dan penyusunan instance list per frame.
- instance dipisah per primitif: sphere, box, cone, cylinder, dan star/octahedron.
- stride instance 12 f32: posisi, skala, rotasi y, warna rgb, emissive, padding.
- `host.html`: host webgpu tipis untuk geometri primitif, shader wgsl, kamera, input, hud, dan bunyi sederhana.
- shader memakai instancing, diffuse moon light, point light dari lentera, specular sederhana, emissive, dan fog.
- state game berada di buffer f32 milik host, jadi modul wasm tidak menyimpan global state.

## build ulang

butuh blood 0.0.22, clang, wasm-ld, dan python3.

```sh
./build.sh
```

hasilnya `game.wasm` dan `dist/index.html`.

## catatan

ini prototype throwaway untuk menilai rasa blood sebagai lapisan simulasi 3d. belum ada asset pipeline, skeletal animation, physics engine, shadow map, atau fallback webgl.

mode qa: tambahkan `?qa=1` untuk render offscreen 800x450 lalu readback ke canvas 2d. mode ini dipakai untuk screenshot headless karena presentasi canvas webgpu swiftshader di vm tidak selalu terkomposit.
