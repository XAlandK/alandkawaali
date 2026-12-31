// پەخشیار in the browser of a television: Samsung, LG and whatever else runs no Android apps.
//
// Written for browsers as old as 2017 (no arrow functions, no promises taken for granted), and for
// remotes of two kinds: those whose arrows arrive here as keys, and those that move a pointer.
(function () {
  'use strict';

  var T = {
    choose: 'کەناڵێک یان ڕادیۆیەک هەڵبژێرە.',
    none: 'هێشتا هیچ دڵخوازێکت نییە. کەناڵێک بکەرەوە، پاشان دەست لە ئەستێرەکە بدە.',
    on: 'ڕاستەوخۆ', opening: 'خەریکی کردنەوەیە', lost: 'پەیوەندی پچڕا، دووبارە هەوڵ دەدرێتەوە',
    held: 'ڕاگیراوە', off: 'وەستاوە', never: 'ئەم وێبگەڕە ناتوانێت ئەم کەناڵە لێ بدات.',
    sound: 'لەسەر ئەندرۆید، ئێرە تەنیا دەنگی هەیە. بۆ وێنە، ئەپەکە دابەزێنە.',
    play: 'لێدان', stop: 'ڕاگرتن', favour: 'زیادکردن بۆ دڵخواز', unfavour: 'لابردن لە دڵخواز'
  };
  var ICONS = {
    play: 'M8 5v14l11-7z', stop: 'M6 6h12v12H6z', next: 'M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z',
    previous: 'M6 6h2v12H6zm3.5 6l8.5 6V6z',
    whole: 'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z',
    smaller: 'M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z',
    star: 'M12 17.3l6.2 3.7-1.6-7L22 9.200l-7.200-.6L12 2 9.200 8.600 2 9.200l5.500 4.800L5.800 21z',
    hollow: 'M22 9.200l-7.200-.6L12 2 9.200 8.600 2 9.200l5.500 4.800L5.800 21l6.200-3.700 6.200 3.700-1.600-7L22 9.200zM12 15.400l-3.800 2.300 1-4.300-3.300-2.900 4.400-.4L12 6.100l1.700 4 4.400.4-3.300 2.900 1 4.300L12 15.400z',
    tv: 'M21 6h-7.600l3.300-3.300-.7-.7-4 4-4-4-.7.7L10.600 6H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm0 14H3V8h18v12zM9 10v8l7-4z'
  };

  var agent = navigator.userAgent;
  var isTv = /smart-?tv|tizen|web0s|webos|netcast|vidaa|hisense|hbbtv|bravia|google ?tv|android ?tv|\baft[a-z]|crkey|roku|vewd|titanos|nettv|viera|philipstv|\btv\b/i.test(agent);
  // Cars run Android, and this page cannot tell a parked one from one that is driven: there the
  // picture is the app's to show. (Asked for «the desktop site», Android calls itself Linux.)
  var soundOnly = !isTv && (/android/i.test(agent) || (/linux/i.test(agent) && navigator.maxTouchPoints > 0));

  function id(name) { return document.getElementById(name); }
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[name] + '"/></svg>'; }
  function find(what) { for (var i = 0; i < STATIONS.length; i++) if (STATIONS[i].id === what) return STATIONS[i]; return null; }
  function keep(name, value) { try { localStorage.setItem('pexshyar.' + name, value); } catch (e) { /* It is forgotten. */ } }
  function kept(name) { try { return localStorage.getItem('pexshyar.' + name); } catch (e) { return null; } }

  var video = id('video'), audio = new Audio(), body = document.body;
  var station = find(kept('last')), wanted = false, phase = 'off', tab = station && !station.tv ? 1 : 0;
  var favourites = (kept('favourites') || '').split(' ').filter(find);

  // ---- What is on, and keeping it on ----------------------------------------------------------

  var media = null, hls = null, tries = 0, mended = false, again = 0, patience = 0, well = 0, lastTime = 0, lastMoved = 0;

  /** Every way there is to play it, the likeliest first. */
  function ways(one) {
    var found = [], hows = [];
    var hasHls = window.Hls && Hls.isSupported();
    var own = video.canPlayType('application/vnd.apple.mpegurl') || video.canPlayType('application/x-mpegURL');
    if (hasHls) hows.push('hls');
    if (own) hows.push('own');
    one.at.forEach(function (address) { if (address.indexOf('.m3u8') < 0) found.push({ at: address, how: 'own' }); });
    hows.forEach(function (how) {
      one.at.forEach(function (address) { if (address.indexOf('.m3u8') >= 0) found.push({ at: address, how: how }); });
    });
    return found;
  }

  function play(one) {
    if (wanted && station === one && phase !== 'held' && phase !== 'never') return;
    station = one;
    wanted = true;
    tries = 0;
    keep('last', one.id);
    load();
  }

  function stop() {
    wanted = false;
    drop();
    set('off');
  }

  function toggle() {
    if (!station) return;
    if (wanted && phase !== 'held' && phase !== 'never') stop(); else play(station);
  }

  function step(by) {
    var all = STATIONS.filter(function (one) { return one.tv === (station ? station.tv : true); });
    play(all[station ? (all.indexOf(station) + by + all.length) % all.length : 0]);
  }

  function load() {
    drop();
    var all = ways(station);
    if (!all.length) return set('never');
    var way = all[tries % all.length];
    set('opening');
    media = station.tv || way.at.indexOf('.m3u8') >= 0 ? video : audio;
    lastTime = 0;
    lastMoved = Date.now();
    patience = setTimeout(lost, 20000);
    if (way.how === 'hls') {
      hls = new Hls({ maxBufferLength: 20, backBufferLength: 20, capLevelToPlayerSize: false });
      if (soundOnly) hls.autoLevelCapping = 0;
      hls.on(Hls.Events.MANIFEST_PARSED, start);
      hls.on(Hls.Events.ERROR, function (_, what) {
        if (!what.fatal) return;
        if (what.type === Hls.ErrorTypes.MEDIA_ERROR && !mended) {
          mended = true;
          hls.recoverMediaError();
        } else lost();
      });
      hls.loadSource(way.at);
      hls.attachMedia(media);
    } else {
      media.src = way.at;
      start();
    }
  }

  function start() {
    var one = media, said = one.play();
    // Older browsers say nothing here, and that is well.
    if (said && said['catch']) said['catch'](function (error) {
      if (one === media && error && error.name === 'NotAllowedError') { clearTimeout(patience); set('held'); }
    });
  }

  function drop() {
    [again, patience, well].forEach(clearTimeout);
    mended = false;
    var old = media;
    media = null;
    if (hls) { hls.destroy(); hls = null; }
    if (old) { old.pause(); old.removeAttribute('src'); old.load(); }
  }

  function lost() {
    if (!wanted) return;
    drop();
    tries++;
    set('lost');
    // Another way at once; the same one again after a little longer each time.
    var round = Math.floor(tries / ways(station).length);
    again = setTimeout(load, round ? Math.min(15, Math.max(3, 3 * round)) * 1000 : 1000);
  }

  function hear(name, act) {
    [video, audio].forEach(function (one) { one.addEventListener(name, function () { if (one === media && wanted) act(); }); });
  }
  hear('playing', function () {
    clearTimeout(patience);
    clearTimeout(well);
    well = setTimeout(function () { tries = 0; mended = false; }, 30000);
    set('on');
  });
  hear('waiting', function () {
    clearTimeout(well);
    clearTimeout(patience);
    patience = setTimeout(lost, 20000);
    set('opening');
  });
  hear('error', function () { if (!hls) lost(); });
  hear('ended', lost);
  // The television's own ⏸, or something else that took the sound.
  hear('pause', function () { if (phase === 'on') { clearTimeout(patience); clearTimeout(well); set('held'); } });
  // Some televisions only stand still, and say nothing.
  setInterval(function () {
    if (!wanted || phase !== 'on' || !media) return;
    if (media.currentTime !== lastTime) { lastTime = media.currentTime; lastMoved = Date.now(); }
    else if (Date.now() - lastMoved > 20000) lost();
  }, 4000);

  // ---- The screen -----------------------------------------------------------------------------

  function mark(one) {
    return '<div class="mark' + (one.tv ? '' : ' radio') + '" style="background:' + one.colour + '">' + one.mark +
      (one.logo ? '<img src="logos/' + one.id + '.webp" alt="" onerror="this.style.display=\'none\'">' : '') + '</div>';
  }

  function set(next) { phase = next; show(); }

  function show() {
    var picture = !!(station && station.tv && wanted && !soundOnly);
    var is = { seen: picture && (phase === 'on' || (phase === 'opening' && video.readyState > 1)), sound: soundOnly, whole: whole, told: told || phase !== 'on', keys: keys, sheet: sheet };
    body.className = Object.keys(is).filter(function (name) { return is[name]; }).join(' ');
    var words = !station ? T.choose : phase === 'never' ? T.never : station.tv && soundOnly ? T.sound : '';
    id('words').textContent = words;
    id('apk').className = 'f' + (words === T.sound ? ' on' : '');
    var face = station ? mark(station) : '<div class="none">' + icon('tv') + '</div>';
    if (id('mark').getAttribute('data-is') !== (station ? station.id : '')) {
      id('mark').innerHTML = face;
      id('mark').setAttribute('data-is', station ? station.id : '');
    }
    ['now', 'over'].forEach(function (where) {
      id(where + '-name').textContent = station ? station.name : '';
      id(where + '-phase').textContent = station ? T[phase === 'never' ? 'off' : phase] : '';
      id(where + '-phase').className = 'phase ' + phase;
    });
    var going = wanted && phase !== 'held' && phase !== 'never', loved = station && favourites.indexOf(station.id) >= 0;
    button('toggle', going ? 'stop' : 'play', going ? T.stop : T.play, !station);
    button('favour', loved ? 'star' : 'hollow', loved ? T.unfavour : T.favour, !station);
    id('favour').className = 'f round' + (loved ? ' lit' : '');
    id('whole').disabled = !picture;
    var tiles = document.querySelectorAll('.tile');
    for (var i = 0; i < tiles.length; i++) tiles[i].className = 'f tile' + (wanted && station && tiles[i].id === 'at-' + station.id ? ' on' : '');
  }

  function button(name, look, says, no) {
    var it = id(name);
    if (it.getAttribute('data-look') !== look) { it.innerHTML = icon(look); it.setAttribute('data-look', look); }
    it.setAttribute('aria-label', says);
    it.disabled = !!no;
  }

  function list() {
    var all = STATIONS.filter(function (one) { return tab === 2 ? favourites.indexOf(one.id) >= 0 : one.tv === (tab === 0); });
    id('list').innerHTML = all.length ? all.map(function (one) {
      return '<div class="slot"><button type="button" class="f tile" id="at-' + one.id + '">' + mark(one) + '<span class="say"><b>' + one.name +
        '</b><i' + (one.about.length > 20 ? ' class="long"' : '') + '>' + one.about + '</i></span>' +
        (favourites.indexOf(one.id) >= 0 ? '<span class="star">' + icon('star') + '</span>' : '') + '</button></div>';
    }).join('') : '<p>' + T.none + '</p>';
    id('list').scrollTop = 0;
    var tabs = id('tabs').children;
    for (var i = 0; i < 3; i++) tabs[i].className = 'f' + (i === tab ? ' on' : '');
    show();
  }

  // ---- The whole screen, and what is over it --------------------------------------------------

  var whole = false, told = false, sheet = false, keys = isTv, telling = 0;

  function tell() {
    told = true;
    clearTimeout(telling);
    telling = setTimeout(function () { told = false; show(); }, 4000);
    show();
  }

  function full(on) {
    var page = document.documentElement;
    var act = on ? page.requestFullscreen || page.webkitRequestFullscreen || page.webkitRequestFullScreen
      : document.exitFullscreen || document.webkitExitFullscreen || document.webkitCancelFullScreen;
    if (!act || on === !!isFull()) return;
    try {
      var said = act.call(on ? page : document);
      if (said && said['catch']) said['catch'](function () { /* The page alone, then. */ });
    } catch (e) { /* The page alone, then. */ }
  }
  function isFull() { return document.fullscreenElement || document.webkitFullscreenElement; }

  // Each of the two is a page of its own to the browser, so that «Back» on any remote leaves it.
  function enter(what) {
    history.pushState({ on: what }, '');
    turn(what);
  }
  function back() { if (whole || sheet) history.back(); }
  function turn(what) {
    var was = whole;
    whole = what === 'whole';
    sheet = what === 'sheet';
    if (whole !== was) full(whole);
    if (whole) { if (document.activeElement) document.activeElement.blur(); tell(); }
    show();
    if (sheet) id('close').focus();
    else if (!whole) stand();
  }
  window.addEventListener('popstate', function (event) { turn(event.state && event.state.on); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (name) {
    document.addEventListener(name, function () { if (whole && !isFull()) back(); });
  });

  // ---- The remote -----------------------------------------------------------------------------

  /** On what is on, or on the first of the list. */
  function stand() {
    var it = (station && id('at-' + station.id)) || document.querySelector('.tile') || id('tabs').children[tab];
    look(it);
  }

  function look(it) {
    it.focus();
    var box = id('list');
    if (!box.contains(it) || box.scrollHeight <= box.clientHeight) return;
    var at = it.getBoundingClientRect(), room = box.getBoundingClientRect(), spare = at.height * .6;
    if (at.top - spare < room.top) box.scrollTop -= room.top - at.top + spare;
    else if (at.bottom + spare > room.bottom) box.scrollTop += at.bottom - room.bottom + spare;
  }

  /** The nearest thing that way: straight ahead before aslant. */
  function move(x, y) {
    var from = document.activeElement, all = document.querySelectorAll('.f'), best = null, least = Infinity;
    if (!from || !from.classList || !from.classList.contains('f')) return stand();
    var a = from.getBoundingClientRect();
    for (var i = 0; i < all.length; i++) {
      var b = all[i].getBoundingClientRect();
      if (all[i] === from || all[i].disabled || !b.width) continue;
      var ahead = x ? (x > 0 ? b.left - a.right : a.left - b.right) : (y > 0 ? b.top - a.bottom : a.top - b.bottom);
      if (ahead < -2) continue;
      var aside = x ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right);
      var middle = x ? Math.abs(a.top + a.bottom - b.top - b.bottom) / 2 : Math.abs(a.left + a.right - b.left - b.right) / 2;
      // Up and down keep to their own side of the screen.
      if (y && aside > 0 && id('shelf').contains(from) !== id('shelf').contains(all[i])) continue;
      var far = Math.max(0, ahead) + aside * 4 + middle * .3;
      if (far < least) { least = far; best = all[i]; }
    }
    if (best) look(best);
  }

  document.addEventListener('keydown', function (event) {
    var key = event.keyCode, act = null;
    switch (key) {
      case 461: case 10009: case 27: case 8: if (!whole && !sheet) return; act = back; break;
      case 33: case 427: act = function () { step(1); }; break;
      case 34: case 428: act = function () { step(-1); }; break;
      case 176: case 418: act = function () { step(1); }; break;
      case 177: case 419: act = function () { step(-1); }; break;
      case 179: case 10252: act = toggle; break;
      case 415: act = function () { if (station) play(station); }; break;
      case 19: case 413: act = stop; break;
      case 38: act = function () { whole ? step(1) : move(0, -1); }; break;
      case 40: act = function () { whole ? step(-1) : move(0, 1); }; break;
      case 37: act = function () { if (!whole) move(-1, 0); }; break;
      case 39: act = function () { if (!whole) move(1, 0); }; break;
      case 13: case 32: if (!whole) return; act = function () {}; break;
      default: return;
    }
    event.preventDefault();
    keys = true;
    if (sheet) { if (act === back) back(); else show(); return; }
    // Held down, a key would run through the channels faster than any of them opens.
    if (!event.repeat || (!whole && key >= 37 && key <= 40)) act();
    if (whole) tell(); else show();
  });

  var pointer = '';
  document.addEventListener('mousemove', function (event) {
    // Some televisions report a pointer that never moved.
    var now = event.screenX + ' ' + event.screenY;
    if (now === pointer) return;
    var first = pointer === '';
    pointer = now;
    if (first && isTv) return;
    keys = false;
    if (whole) tell(); else show();
  });

  function press(name, act) { id(name).addEventListener('click', act); }
  function open() { if (station && station.tv && wanted && !soundOnly && !whole) enter('whole'); }

  id('list').addEventListener('click', function (event) {
    var it = event.target;
    while (it && it !== this && !/^at-/.test(it.id)) it = it.parentNode;
    if (!it || it === this) return;
    play(find(it.id.slice(3)));
    open();
  });
  [0, 1, 2].forEach(function (i) { id('tabs').children[i].addEventListener('click', function () { tab = i; list(); }); });
  press('toggle', toggle);
  press('next', function () { step(1); });
  press('previous', function () { step(-1); });
  press('whole', open);
  press('name', function () { enter('sheet'); });
  press('close', back);
  press('favour', function () {
    var at = favourites.indexOf(station.id);
    if (at >= 0) favourites.splice(at, 1); else favourites.push(station.id);
    keep('favourites', favourites.join(' '));
    var top = id('list').scrollTop;
    list();
    id('list').scrollTop = top;
  });
  press('face', function (event) {
    if (event.target === id('apk')) return;
    if (whole) tell(); else open();
  });
  press('over-next', function () { step(1); });
  press('over-previous', function () { step(-1); });
  press('over-smaller', back);
  id('sheet').addEventListener('click', function (event) { if (event.target === this) back(); });

  id('next').innerHTML = id('over-next').innerHTML = icon('next');
  id('previous').innerHTML = id('over-previous').innerHTML = icon('previous');
  id('whole').innerHTML = icon('whole');
  id('over-smaller').innerHTML = icon('smaller');
  if (history.state) history.replaceState(null, '');
  list();
  stand();
})();
