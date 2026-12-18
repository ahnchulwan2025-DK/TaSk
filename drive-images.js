/* 드라이브 이미지 연결: drive-manifest.js 의 파일 ID로 상대경로 이미지를 Google Drive 이미지로 바꿉니다.
   각 페이지 <html data-drive="키"> 로 어떤 폴더를 쓸지 정합니다. */
(function () {
  var M = window.DRIVE_MANIFEST || {};
  var key = document.documentElement.getAttribute('data-drive');
  var entry = M[key] || {};
  var files = entry.files || {};
  var byName = {};
  Object.keys(files).forEach(function (p) {
    var n = p.split('/').pop();
    byName[n] = byName[n] === undefined ? files[p] : null; // 이름이 겹치면 이름만으로는 찾지 않음
  });
  function idOf(path) {
    if (!path) return null;
    try { path = decodeURIComponent(path); } catch (e) {}
    path = path.replace(/^\.\//, '');
    return files[path] || byName[path.split('/').pop()] || null;
  }
  window.driveImg = function (path, w) {
    var id = idOf(path);
    return id ? 'https://lh3.googleusercontent.com/d/' + id + '=w' + (w || 2560) : null;
  };
  window.driveView = function (path) {
    var id = idOf(path);
    return id ? 'https://drive.google.com/file/d/' + id + '/view' : null;
  };
  window.driveFolderUrl = entry.folder ? 'https://drive.google.com/drive/folders/' + entry.folder : null;

  function swap() {
    document.querySelectorAll('img[src]').forEach(function (img) {
      var src = img.getAttribute('src');
      if (/^(data:|blob:|https?:)/.test(src)) return;
      var u = window.driveImg(src);
      if (u) { img.referrerPolicy = 'no-referrer'; img.loading = 'lazy'; img.src = u; }
    });
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (/^(#|data:|blob:|https?:|mailto:)/.test(href)) return;
      var u = window.driveView(href);
      if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; }
    });
  }
  function bar() {
    if (document.getElementById('site-bar')) return;
    var b = document.createElement('div');
    b.id = 'site-bar';
    b.style.cssText = 'position:sticky;top:0;z-index:9999;display:flex;gap:16px;align-items:center;justify-content:space-between;padding:10px 20px;background:#14110d;color:#efe6d2;font:14px/1.4 "Noto Sans KR","Malgun Gothic",sans-serif';
    var home = document.createElement('a');
    home.href = '../index.html';
    home.textContent = '← 전체 목록';
    home.style.cssText = 'color:#efe6d2;text-decoration:none;font-weight:700';
    b.appendChild(home);
    if (window.driveFolderUrl) {
      var f = document.createElement('a');
      f.href = window.driveFolderUrl; f.target = '_blank'; f.rel = 'noopener';
      f.textContent = '드라이브 폴더 열기';
      f.style.cssText = 'color:#e0b45a;text-decoration:none';
      b.appendChild(f);
    }
    document.body.insertBefore(b, document.body.firstChild);
  }
  window.driveSwapImages = swap;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { swap(); bar(); });
  else { swap(); bar(); }
})();
