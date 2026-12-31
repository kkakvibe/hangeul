/* 한글이랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'hangeul-'로 시작하고, 옛 저장소를 지울 때도 'hangeul-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'hangeul-v26.12.31.23.17';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png', 'splash/014074.webp', 'splash/0e0802.webp', 'splash/161274.webp', 'splash/3a54d9.webp', 'splash/68c289.webp', 'splash/a17b00.webp', 'splash/a5c00f.webp', 'splash/dongle.woff2'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["img/key.webp", "img/shell.webp", "licenses/ofl-dongle.txt", "licenses/apache-2.0.txt", "img/s-broom.webp", "img/s-road.webp", "img/s-feet.webp", "img/s-bucket.webp", "img/s-pick.webp", "img/s-paper.webp", "img/s-cow.webp", "img/s-ox.webp", "img/s-bridge.webp", "img/s-dango.webp", "img/s-brick.webp", "img/s-gem.webp", "img/s-bean.webp", "img/s-ricep.webp", "img/s-sweat.webp", "img/s-eye.webp", "img/s-eyes.webp", "img/s-nose.webp", "img/s-shake.webp", "img/s-ache.webp", "img/s-fist.webp", "img/s-eagle.webp", "img/s-coin.webp", "img/face-wow.webp", "img/face-good.webp", "img/face-tear.webp", "img/face-hmm.webp", "friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-5.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-5.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-5.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-5.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-5.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-5.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-5.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-5.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-5.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-5.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-5.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-5.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-5.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-5.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-5.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-5.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-5.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-5.webp", "img/ant.webp", "img/apple.webp", "img/baby.webp", "img/backpack.webp", "img/bag.webp", "img/ball.webp", "img/balloon.webp", "img/banana.webp", "img/bear.webp", "img/bed.webp", "img/bike.webp", "img/bird.webp", "img/book.webp", "img/boy.webp", "img/bread.webp", "img/bus.webp", "img/butterfly.webp", "img/cake.webp", "img/camera.webp", "img/candy.webp", "img/car.webp", "img/carrot.webp", "img/cat.webp", "img/chair.webp", "img/chocolate.webp", "img/clap.webp", "img/clock.webp", "img/cloud.webp", "img/coat.webp", "img/cookie.webp", "img/crab.webp", "img/cry.webp", "img/cucumber.webp", "img/cup.webp", "img/dad.webp", "img/dog.webp", "img/doll.webp", "img/donut.webp", "img/door.webp", "img/draw.webp", "img/drum.webp", "img/ear.webp", "img/egg.webp", "img/eight.webp", "img/empty.webp", "img/finger.webp", "img/fire.webp", "img/fish.webp", "img/five.webp", "img/flower.webp", "img/foot.webp", "img/forest.webp", "img/friend.webp", "img/gift.webp", "img/gloves.webp", "img/grandma.webp", "img/grandpa.webp", "img/grape.webp", "img/hair.webp", "img/hand.webp", "img/happy.webp", "img/hat.webp", "img/heart.webp", "img/hen.webp", "img/horse.webp", "img/hospital.webp", "img/house.webp", "img/ice.webp", "img/kid.webp", "img/leaf.webp", "img/leg.webp", "img/letter.webp", "img/map.webp", "img/milk.webp", "img/mom.webp", "img/monkey.webp", "img/moon.webp", "img/mountain.webp", "img/mouth.webp", "img/mushroom.webp", "img/night.webp", "img/noodle.webp", "img/pants.webp", "img/pear.webp", "img/pencil.webp", "img/piano.webp", "img/pig.webp", "img/plane.webp", "img/plate.webp", "img/play.webp", "img/point.webp", "img/potato.webp", "img/rabbit.webp", "img/rain.webp", "img/rainbow.webp", "img/read.webp", "img/rice.webp", "img/robot.webp", "img/rock.webp", "img/rod.webp", "img/school.webp", "img/scissors.webp", "img/sea.webp", "img/shirt.webp", "img/shoe.webp", "img/short.webp", "img/sing.webp", "img/sit.webp", "img/six.webp", "img/small.webp", "img/smile.webp", "img/snail.webp", "img/snow.webp", "img/snowman.webp", "img/soap.webp", "img/sock.webp", "img/soup.webp", "img/spider.webp", "img/spoon.webp", "img/star.webp", "img/store.webp", "img/strawberry.webp", "img/sun.webp", "img/swim.webp", "img/talk.webp", "img/teacher.webp", "img/tiger.webp", "img/tomato.webp", "img/toothbrush.webp", "img/train.webp", "img/tree.webp", "img/trumpet.webp", "img/turtle.webp", "img/umbrella.webp", "img/walk.webp", "img/water.webp", "img/watermelon.webp", "img/win.webp", "img/wind.webp", "img/window.webp", "img/wolf.webp", "snd/fx-0.wav", "snd/fx-1.wav", "snd/fx-2.wav", "snd/fx-5.wav", "snd/fx-7.wav", "snd/fx-start.wav", "img/bee.webp", "img/bone.webp", "img/candle.webp", "img/salad.webp", "img/sheep.webp", "img/think.webp", "img/woman.webp"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('hangeul-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('hangeul-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
