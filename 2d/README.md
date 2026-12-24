# kepi antar lentera, prototype blood

pertanyaan prototype: apakah blood sudah enak dipakai membuat game browser kecil, dengan logic dan rendering pixel di blood, sedangkan browser hanya menjadi host tipis?

## cara main

buka `dist/index.html` langsung di browser. file itu mandiri, wasm blood sudah tertanam sebagai base64.

- bergerak: tombol panah atau wasd
- dash: space, sambil bergerak
- ulang: r
- jeda: p
- di layar sentuh tersedia pad arah dan tombol dash

tujuan: kumpulkan lentera bintang sebanyak mungkin dalam 60 detik. setiap lentera memberi skor dan tambahan waktu 2,5 detik. hindari ubur-ubur, kepi punya 3 nyawa.

## arsitektur

- `src/game.blood`: seluruh logic game dan rendering frame 480x270 ke pixel buffer rgba.
- `host.html`: host browser tipis untuk input keyboard/sentuh, menyalin pixel buffer ke canvas, hud, dan bunyi sederhana.
- state game disimpan di buffer byte milik host dan diteruskan ke export blood `tick(state, framebuffer, input, dt_ms)`, jadi modul wasm tidak menyimpan global state.
- target build: `wasm32-unknown-unknown`, emit `cdylib`, optimasi `z`.

## build ulang

butuh blood 0.0.22, clang, wasm-ld, dan python3.

```sh
./build.sh
```

hasilnya `game.wasm` dan `dist/index.html`.

## catatan evaluasi awal

- ukuran wasm hasil build dicatat di badge halaman game.
- halaman menampilkan fps dan rata-rata waktu tick blood secara langsung.
- ini prototype throwaway untuk menilai rasa bahasa, ukuran wasm, dan performa pixel buffer, bukan fondasi production.
