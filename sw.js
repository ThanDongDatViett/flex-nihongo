'use strict';
// Giữ các file của trang web ngay trong trình duyệt: từ lần mở thứ hai trang
// hiện ngay, không phải chờ GitHub Pages. Có bản mới thì tải ngầm, lần mở sau
// mới dùng. Chỉ giữ file tĩnh của trang; dữ liệu học (Supabase) không đi qua đây.
//
// Tệp này là mẫu: tool/build_sw.dart điền danh sách file rồi ghi ra build/web/sw.js.

const VERSION = '4509819a3509092d';
// Tên riêng cho từng app: hai app nằm chung tên miền nên chung kho lưu.
const PREFIX = 'flex-nihongo-';
const CACHE = PREFIX + VERSION;
// Đường dẫn -> SHA-256 của mọi file được phép giữ.
const FILES = {"assets/AssetManifest.bin":"e9757c79953f5d4f50b475478908c870b0607b079cbb08511b4fd43296abb7cf","assets/AssetManifest.bin.json":"a9b9ca508d2bd698527f70843c6fbba26a8125cbcae967d60a46559a1143c2f0","assets/FontManifest.json":"e316ecfcaf09fcf7fa87dc2ee4b18cb8a50207730d48b3a5d4e2cac5b8521124","assets/assets/fonts/Baloo2.ttf":"d47a6852548059b1db49a1319d06d499d546c3fa2237cf9eee9c43c8abb025c2","assets/assets/fonts/BeVietnamPro-Bold.ttf":"7f738fe5c43c8872807b20e2d30d42163618de8a4daf7f48a939adac32c16847","assets/assets/fonts/BeVietnamPro-ExtraBold.ttf":"44dbfa01553d227bec76ba6446c5618870a76a4a3297f41630dde859d0650d02","assets/assets/fonts/BeVietnamPro-Medium.ttf":"b60832bfa0fcd015158112c64d7e3fdad3b0c6287d1823f85a3103636e845268","assets/assets/fonts/BeVietnamPro-Regular.ttf":"cd1ef6e9d7db28ad5cdb88a65ccbe693870e60d340b791f349d248342b4fe4c3","assets/assets/fonts/BeVietnamPro-SemiBold.ttf":"bd8e27eb02720b9d91e59e4f10a90878643219f25ce6a8d9a4f06a8a88d3bb71","assets/assets/fonts/NotoColorEmoji-FN.ttf":"f3e2bc760396a318b95aaa5eb120ac5876495b2fa09a0bfc8961cfc74c8c750f","assets/assets/fonts/NotoSansJP-Regular.otf":"9e3da0b9e2289e4f4e0abbf66a7817119feb278ca1b5395505a445218839cd69","assets/assets/fonts/NotoSansSymbols2-FN.ttf":"7e3051a22302bb31edad27c780d5ffc4dc450abfc1ded880421fc064ea05e645","assets/assets/images/logo.webp":"322e588ffee34e03c3976c54f6e476af2b2da1e630e03b23d0238c88b8a77c2b","assets/assets/ranks/awakening.png":"dedae2e0203fd9d85e3074d48ffb4bdcb069162e4eee1c54b46ce6cdf8267fa5","assets/assets/ranks/blossom.png":"5b51d232f196d721c8ac94c7a48e2b6dddc652e20b535780340611ee20440aee","assets/assets/ranks/grandmaster.png":"0ca14648ad0b62631c16258bdc852c21aeaf4d6135e9eb4e1ec3e91c4f64136b","assets/assets/ranks/initiate.png":"6ce04fff7781a5f39ae4e2456899bc2ee47a9d7a51f475abf7e0ba32a7b7fe0e","assets/assets/ranks/kanaScholar.png":"48ad959dc413a7712f659003eba1d194c6e43ecb3207ddb643baee90c7a17cf9","assets/assets/ranks/legend.png":"57cf1c17cdf08c55d15210353b57bad659b9162b4e59fa929df960a47559ffcd","assets/assets/ranks/linguist.png":"e67e27627beb72f7d0fddf1c23d619fae233c3783d382d28c67a953517cabd6a","assets/assets/ranks/spirit.png":"cdc0c176e0a12688e4cbe58f6565680eba81f04bee1d290368af894d8b569c06","assets/assets/ranks/summit.png":"94d2c9d6edf3a0db7f8e621bc1166d15bf196410c48aef090ec3a45b38e9a346","assets/assets/vocab/cloze_guess.json.gz":"5770d9649a1b7ac8b800caacff5095a26d4b847347ab61229c05d637331e7049","assets/assets/vocab/vocab_bank.json.gz":"fa5bdfb61804201b67079f1b0a5489c0aa4acde4c4e67aea246eaa8f0684e5c6","assets/fonts/MaterialIcons-Regular.otf":"68e0050018f3c60ff8b6bb1bf27bdbfcdc155e952ed75e7342ff0f9ff6fe87b0","assets/shaders/ink_sparkle.frag":"2dca5ab93d4ec29e963f996f3916320ba60825e9537dfb149a68008c7a16b026","assets/shaders/stretch_effect.frag":"ab412f07a5b9b50b67a885b24dbe16929738ae28630407d6490c924caf0a3220","favicon.png":"8d6fdc6390cf2b706774f1383c7a191469e04dc26e290e972d955a53b3b8b5d6","flutter_bootstrap.js":"5c370e6072dba0ec709bd275a88f9025ce0580f07520ef0fae4cd098980d2d53","icons/Icon-192.png":"09dadc8af10ddfb94696eb27bd3fc5c09423dc1feae017c3c46a025fe23431ad","icons/Icon-512.png":"80fce424da8f65e0681c2c397d248358ea16f50f6899681eaf51d711b24b7691","icons/Icon-maskable-192.png":"0d809271743da2f91d75e83aa4b6b0601ad4b79e5d5fb904891aed1440dff9c3","icons/Icon-maskable-512.png":"259b257a66c6db003021c47b4f2ce75bed2fbaffd03e6ac17a91d6f7786cc396","index.html":"18beb9986a71a2ff4329a838b875933b3e872255710be092ad1388f5ec8dac60","main.dart.js":"27a9bdf9f7970d00f893dd08689f4b964f268eed38851fec0c72b881bc2c14f2","manifest.json":"b8dcdb3333b67e39fc1a7eeb0c0be365aaa60880638c92ef1c1fb10ed9d25d2e"};
// Các file cần để mở trang: tải đủ và đúng hết thì bản mới mới được dùng.
const CORE = ["assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/FontManifest.json","assets/assets/fonts/Baloo2.ttf","assets/assets/fonts/BeVietnamPro-Bold.ttf","assets/assets/fonts/BeVietnamPro-ExtraBold.ttf","assets/assets/fonts/BeVietnamPro-Medium.ttf","assets/assets/fonts/BeVietnamPro-Regular.ttf","assets/assets/fonts/BeVietnamPro-SemiBold.ttf","assets/assets/fonts/NotoColorEmoji-FN.ttf","assets/assets/fonts/NotoSansJP-Regular.otf","assets/assets/fonts/NotoSansSymbols2-FN.ttf","assets/assets/images/logo.webp","assets/assets/vocab/cloze_guess.json.gz","assets/assets/vocab/vocab_bank.json.gz","assets/fonts/MaterialIcons-Regular.otf","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag","flutter_bootstrap.js","index.html","main.dart.js"];

const BASE = new URL('./', self.location.href);
const LIST = new URL('__files.json', BASE).href;
const keyOf = (path) => new URL(path, BASE).href;

async function sha256(buffer) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buffer));
  return Array.from(d, (b) => b.toString(16).padStart(2, '0')).join('');
}

/// Chỉ cất khi nội dung đúng bản này. GitHub có thể trả file cũ thêm vài phút
/// sau khi đưa bản mới lên; cất nhầm thì trang sẽ lẫn hai bản.
async function store(cache, path, response) {
  if (!response.ok) return false;
  const body = await response.arrayBuffer();
  if ((await sha256(body)) !== FILES[path]) return false;
  const type = response.headers.get('Content-Type') || 'application/octet-stream';
  await cache.put(keyOf(path), new Response(body, { headers: { 'Content-Type': type } }));
  return true;
}

async function download(cache, path) {
  if (await cache.match(keyOf(path))) return;
  const url = path === 'index.html' ? BASE.href : keyOf(path);
  // Trang vừa tải xong file này: dùng lại, khỏi tải lần nữa.
  if (await store(cache, path, await fetch(url, { cache: 'force-cache' }))) return;
  if (await store(cache, path, await fetch(url + '?v=' + FILES[path], { cache: 'no-store' }))) return;
  throw new Error('Chưa có bản mới của ' + path);
}

/// File không đổi so với bản trước thì chép sang, không tải lại.
async function copyUnchanged(cache) {
  for (const name of await caches.keys()) {
    if (!name.startsWith(PREFIX) || name === CACHE) continue;
    const old = await caches.open(name);
    const list = await old.match(LIST);
    if (!list) continue;
    const files = await list.json();
    for (const path of Object.keys(FILES)) {
      if (files[path] !== FILES[path] || (await cache.match(keyOf(path)))) continue;
      const hit = await old.match(keyOf(path));
      if (hit) await cache.put(keyOf(path), hit);
    }
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.put(LIST, new Response(JSON.stringify(FILES)));
    await copyUnchanged(cache);
    // File nào tải được thì giữ lại; còn thiếu thì lần mở sau tải tiếp.
    const results = await Promise.allSettled(CORE.map((path) => download(cache, path)));
    const failed = results.find((r) => r.status === 'rejected');
    if (failed) throw failed.reason;
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// Trang báo đã mở xong: lúc này đổi sang bản mới không làm lẫn file.
self.addEventListener('message', (event) => {
  if (event.data === 'activate') self.skipWaiting();
});

async function serve(event, path) {
  let cache = null;
  try {
    cache = await caches.open(CACHE);
    const hit = await cache.match(keyOf(path));
    if (hit) return hit;
  } catch (_) {
    // Kho lưu hỏng hoặc bị xóa: lấy từ mạng như bình thường.
  }
  const response = await fetch(event.request);
  if (cache && response.ok) {
    event.waitUntil(store(cache, path, response.clone()).catch(() => {}));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  const path = url.pathname.slice(BASE.pathname.length) || 'index.html';
  if (!Object.prototype.hasOwnProperty.call(FILES, path)) return;
  event.respondWith(serve(event, path));
});
