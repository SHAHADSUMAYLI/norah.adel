/* بيانات الهويات البصرية: أضف أو عدّل الهويات من هنا فقط */

// رسم SVG بديل يظهر إذا تعذر تحميل الصورة
function buildIdentityArtwork(brand, bg, bg2, badge, tagline) {
  const clean = s => String(s).replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620" width="900" height="620">
<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${bg}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient>
<radialGradient id="s" cx="50%" cy="38%" r="55%"><stop offset="0%" stop-color="#fff" stop-opacity="0.24"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="900" height="620" fill="url(#g)"/><rect width="900" height="620" fill="url(#s)"/>
<circle cx="760" cy="110" r="140" fill="#fff" fill-opacity="0.08"/><circle cx="145" cy="510" r="175" fill="#fff" fill-opacity="0.07"/>
<rect x="64" y="64" width="772" height="492" rx="34" fill="none" stroke="#fff" stroke-opacity="0.24" stroke-width="2"/>
<rect x="330" y="148" width="240" height="44" rx="22" fill="#fff" fill-opacity="0.18"/>
<text x="450" y="177" text-anchor="middle" fill="#fff" font-family="Tajawal,Cairo,sans-serif" font-size="22" font-weight="800">${clean(badge)}</text>
<text x="450" y="292" text-anchor="middle" fill="#fff" font-family="Cairo,Tajawal,sans-serif" font-size="64" font-weight="900">${clean(brand)}</text>
<line x1="290" y1="336" x2="610" y2="336" stroke="#fff" stroke-opacity="0.4" stroke-width="2"/>
<text x="450" y="392" text-anchor="middle" fill="#fff" fill-opacity="0.92" font-family="Tajawal,Cairo,sans-serif" font-size="28" font-weight="700">${clean(tagline)}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// مصادر الصورة (جوجل درايف) مع بدائل تلقائية
function getDirectSources(driveId, fallbackSvg) {
  return {
    primary:   `https://lh3.googleusercontent.com/d/${driveId}=w1200`,
    secondary: `https://drive.google.com/uc?export=view&id=${driveId}`,
    tertiary:  `https://drive.google.com/thumbnail?id=${driveId}&sz=w1200`,
    fallback:  fallbackSvg
  };
}

// اختصار: عنصر صورة واحد
const item = (caption, driveId, brand, bg, bg2, badge, tag) =>
  ({ caption, ...getDirectSources(driveId, buildIdentityArtwork(brand, bg, bg2, badge, tag)) });

// صور الهويات الإبداعية المتنوعة: [الترتيب، معرف الصورة، لون1، لون2، الشارة، العبارة]
const creativeRaw = [
  ['أول','1iwGc01uyoiWdiTsuE4A1l-ghCL0tfgBU','#376b78','#203f47','تصميم وهوية','رؤية بصرية متكاملة'],
  ['ثانٍ','1vLpsqrU6EjgYEJET2HofnTwhfh3shteU','#427b88','#25474f','حملة بصرية','تناغم الألوان والتكوين'],
  ['ثالث','1cQtsnRlUxGYfIAQRW_HP71EWzjG2a5-H','#346470','#1d3940','إبداع بصري','تفاصيل تمنح العلامة حضوراً'],
  ['رابع','1hdnpNjBmzbCenxgOcaPry5qFkHuCw3K3','#497f8c','#284952','تصميم إعلاني','حضور بصري واضح ومميز'],
  ['خامس','1vGudaIQWZt65oDbDCIItSy1GH0GxT7uA','#3b6f7c','#214149','هوية متكاملة','وضوح وتميز في كل تفصيل'],
  ['سادس','1Y0j9637Rjk_Dt1driHYjygFsnnls7LfY','#447b88','#26464e','تصميم جرافيكي','أفكار بصرية نابضة بالحياة'],
  ['سابع','1Khk9hmoehfxMUvIha4o2IL5g3N3bCSJ1','#356673','#1e3a42','حملة تسويقية','توازن بصري جذاب'],
  ['ثامن','1dwN9MxJzfxVVki3TsR0_6ySxBNBl59K4','#487e8b','#274850','هوية حديثة','بصمة بصرية معاصرة'],
  ['تاسع','155xGkum8aq1Jin9kGYVuywAtw3jPGlxK','#396d7a','#204048','تصميم احترافي','تكوين يبرز جوهر العلامة'],
  ['عاشر','126FdAxPhTF104DyoWxCUmqcpAieUhFOx','#417886','#24454d','إبداع وهوية','لمسات بصرية متقنة'],
  ['حادي عشر','1RC92xCYa7bPsylFyplw-1HnysRRZTTkf','#366774','#1e3c44','تصميم مبتكر','إيقاع بصري حيوي'],
  ['ثاني عشر','1H0fQilvUN6YYfu_RNERh_0eSqP4ECQ2T','#477d8a','#26474f','حملة إبداعية','حضور لافت وتفاصيل دقيقة'],
  ['ثالث عشر','15bEhg3lNYJcGhk3c2eDNgTRNKR2yjrpu','#3a6e7b','#214048','هوية بصرية','رؤية فنية متجددة'],
  ['رابع عشر','1ueKAiMCx3P1Iv_MYp2nK0kYCp-1l3BvA','#437987','#25464e','تصميم متكامل','تناغم بصري متقن']
];

