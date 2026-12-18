/* 스토리보드: 컷 이미지(images/, images/color/, 컷 이미지/)와 참고 이미지를 드라이브에서 불러옵니다. */
(function () {
  if (typeof modeImageCandidates !== 'function' || !window.driveImg) return;
  var orig = modeImageCandidates;
  modeImageCandidates = function (id, mode) {
    var list = orig(id, mode);
    if (modeFolders[mode] && modeFolders[mode].selected) return list;
    var d = list.map(function (p) { return window.driveImg(p); }).filter(Boolean);
    return d.length ? d : list;
  };
  imageCandidates = modeImageCandidates;
  if (typeof refUrl === 'function') {
    var origRef = refUrl;
    refUrl = function (r) {
      var p = r.path || ('참고 이미지/' + r.file);
      return window.driveImg(p) || origRef(r);
    };
  }
  try { render(); } catch (e) {}
})();
