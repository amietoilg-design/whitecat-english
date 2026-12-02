/* 하얀고양이 영어 — 안드로이드 WebView용 음성 안내 브리지
 *
 * 안드로이드 WebView에는 Web Speech API(speechSynthesis)가 없습니다.
 * 앱에 연결된 안드로이드 기본 TTS 엔진(window.AndroidTTS)을 감싸서,
 * 게임 코드가 평소처럼 speechSynthesis 를 쓰면 실제로 영어 발음이 나오게 합니다.
 * (HTML을 그냥 브라우저에서 열면 window.AndroidTTS 가 없으므로 아무 일도 하지 않습니다.)
 */
(function () {
  var B = window.AndroidTTS;
  if (!B) return;

  function Utterance(text) {
    this.text = (text == null) ? '' : String(text);
    this.lang = 'en-US';
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
    this.voice = null;
    this.onstart = null;
    this.onend = null;
    this.onerror = null;
  }

  var voiceList = [{
    name: 'Android TTS (en-US)',
    lang: 'en-US',
    voiceURI: 'android-tts',
    'default': true,
    localService: true
  }];

  var synth = {
    speaking: false,
    pending: false,
    paused: false,
    onvoiceschanged: null,
    getVoices: function () { return voiceList.slice(); },
    cancel: function () {
      try { B.stop(); } catch (e) {}
      synth.speaking = false;
      synth.pending = false;
    },
    pause: function () {},
    resume: function () {},
    speak: function (u) {
      try {
        if (!u) return;
        var text = (u.text != null) ? String(u.text) : String(u);
        if (!text) return;
        var rate = parseFloat(u.rate);
        if (!isFinite(rate) || rate <= 0) rate = 1;
        var pitch = parseFloat(u.pitch);
        if (!isFinite(pitch) || pitch <= 0) pitch = 1;
        synth.speaking = true;
        B.speak(text, Math.min(Math.max(rate, 0.3), 2.0), Math.min(Math.max(pitch, 0.5), 2.0));
      } catch (e) {}
    }
  };

  /* 페이지가 실제로 보게 될 speechSynthesis 객체 */
  var effective = synth;

  function patchInPlace(target) {
    try {
      target.speak = synth.speak;
      target.cancel = synth.cancel;
      target.getVoices = synth.getVoices;
      target.pause = synth.pause;
      target.resume = synth.resume;
      return true;
    } catch (e) {
      return false;
    }
  }

  try {
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      get: function () { return synth; }
    });
  } catch (e) {
    var current = null;
    try { current = window.speechSynthesis; } catch (e2) {}
    if (current && current !== synth) {
      patchInPlace(current);
      effective = current;
    } else {
      try { window.speechSynthesis = synth; } catch (e3) {}
      effective = synth;
    }
  }

  try { window.SpeechSynthesisUtterance = Utterance; } catch (e) {}

  /* 페이지는 목소리 목록이 준비되면 pickVoice() 로 목소리를 고릅니다. 한 번 알려 줍니다. */
  setTimeout(function () {
    try {
      if (typeof effective.onvoiceschanged === 'function') effective.onvoiceschanged();
    } catch (e) {}
  }, 400);
})();
