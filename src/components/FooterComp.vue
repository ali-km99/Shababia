<template>
  <footer class="site-footer" dir="rtl">
    <div class="footer-main">
      <div class="footer-about"><RouterLink to="/"><img src="../assets/imgs/newLogo.png" alt="راديو الشبابية" /></RouterLink><p>صوتُنا يمتد، ورسالتُنا تستمر.<br/>منبر شبابي ليبي يربط الأجيال بالمحتوى الهادف.</p></div>
      <div><h3>اكتشف</h3><ul><li><RouterLink to="/">الرئيسية</RouterLink></li><li><RouterLink to="/Programs">برامجنا</RouterLink></li><li><RouterLink to="/News">آخر الأخبار</RouterLink></li><li><RouterLink to="/about">عن الشبابية</RouterLink></li></ul></div>
      <div><h3>تواصل معنا</h3><ul><li><a href="tel:+218921230000">092 123 0000</a></li><li><a href="mailto:Shababia@gmail.com">Shababia@gmail.com</a></li><li><span>راديو الشبابية · 88.1 FM</span></li></ul></div>
      <div><h3>استمع إلينا</h3><p>البث المباشر متاح من مشغل الموقع.</p><a class="footer-listen" href="#radio-player">انتقل إلى المشغل ←</a></div>
    </div>
    <div class="footer-bottom"><span>© {{ new Date().getFullYear() }} راديو الشبابية. جميع الحقوق محفوظة.</span><RouterLink to="/contact">اتصل بنا</RouterLink></div>
  </footer>
</template>
