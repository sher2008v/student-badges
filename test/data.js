/*
راهنمای سریع:
- active: true        بج برای همه نمایش داده می‌شود (کسب‌نشده‌ها «در انتظار» هستند).
- earned: ['b1']      این دانش‌آموز بج b1 را گرفته.
- overrides           جایگزین کردن بج یک نفر. مثال:
                      overrides: { b3: { title: 'عنوان جدید', desc: '...', active: true } }
- note: "یک جمله از طرف منتور"  در بخش «سخن منتور» ابتدای صفحه نمایش داده می‌شود (اگر خالی باشد، متن DEFAULT_NOTE همین فایل نمایش داده می‌شود).
- dates: { b1: "1405/09/26" }  تاریخ دریافت هر بج (شمسی، سال/ماه/روز). در پنجره‌ی بج نوشته می‌شود و تا ۷ روز برچسب «جدید» هم می‌گیرد.
- tag: "یک خط کوتاه درباره‌ی بج"  (اختیاری) زیر عنوان در تصویر اشتراک‌گذاری نوشته می‌شود؛ اگر نباشد، از اولین جمله‌ی توضیحات ساخته می‌شود.
- {name} در توضیحات   با نام کامل دانش‌آموز جایگزین می‌شود.
- کلید هر دانش‌آموز (مثلاً x7k2p9qa) همان چیزی است که در لینک ?student= می‌آید.
*/

// متن پیش‌فرض «سخن منتور» برای دانش‌آموزی که note اختصاصی ندارد (هر وقت خواستی عوضش کن)
const DEFAULT_NOTE = "هر بجی که می‌گیری، نشانه‌ی قدمی است که خودت برداشته‌ای. مسیر را ادامه بده؛ من کنارت هستم.";

const BADGE_CATALOG = {
  b1:    { title: "حل‌گر مسئله", active: true, tag: "شناسایی، تحلیل و حل یک مسئله‌ی پیچیده با استدلال منطقی", desc: "{name} عزیز، با تکیه بر استدلال منطقی و تفکر ساختارمند، یک مسئله‌ی پیچیده را در پروژه‌ات شناسایی، تحلیل و حل کردی. این یعنی به‌جای حدس، با دلیل پیش رفتی؛ مهارتی که در هر مسیر علمی و فنی تو را از بقیه متمایز می‌کند.", svg: `<svg class="bdg" viewBox="-16 -16 232 232" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="psR" gradientUnits="userSpaceOnUse" x1="20" y1="10" x2="180" y2="190"><stop offset="0" stop-color="#2ef2ff"/><stop offset=".55" stop-color="#8f7bff"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient>
<linearGradient id="psR2" gradientUnits="userSpaceOnUse" x1="180" y1="10" x2="20" y2="190"><stop offset="0" stop-color="#2ef2ff"/><stop offset=".55" stop-color="#8f7bff"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient>
<radialGradient id="psBody" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#1d2358"/><stop offset=".6" stop-color="#0b0d26"/><stop offset="1" stop-color="#05050f"/></radialGradient>
<radialGradient id="psCore"><stop offset="0" stop-color="#bff9ff" stop-opacity=".95"/><stop offset=".45" stop-color="#2ef2ff" stop-opacity=".4"/><stop offset="1" stop-color="#8f7bff" stop-opacity=".08"/></radialGradient>
<radialGradient id="psHalo" cx="100" cy="90" r="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2ef2ff" stop-opacity=".5"/><stop offset="1" stop-color="#2ef2ff" stop-opacity="0"/></radialGradient>
<linearGradient id="psGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="psPlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3478"/><stop offset="1" stop-color="#0a0b22"/></linearGradient>
<linearGradient id="psEdge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#8f7bff" stop-opacity=".2"/><stop offset="1" stop-color="#ff2bd6" stop-opacity=".55"/></linearGradient>
<linearGradient id="psSh"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="psClip"><polygon points="100,34 157.2,67 157.2,133 100,166 42.8,133 42.8,67"/></clipPath>
<filter id="psG" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="psS" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
<style>
.psl{transform:translate(calc(var(--mx)*var(--n)*1px),calc(var(--my)*var(--n)*1px - (1 - var(--asm))*var(--n)*1.4px))}
.psr{transform-origin:100px 100px;transform:rotate(calc(var(--rot)*1deg))}
.psq{transform-origin:100px 100px;transform:rotate(calc(var(--rot)*-1.4deg))}
.psx{transform:translateX(calc(var(--rot)*1.7px - 60px)) skewX(-20deg)}
.ps-run{stroke-dasharray:6 70;animation:psDash 3.4s linear infinite}
@keyframes psDash{from{stroke-dashoffset:0}to{stroke-dashoffset:-76}}
.ps-node{animation:psPulse 2.6s ease-in-out infinite}
@keyframes psPulse{50%{opacity:.4}}
.ps-core{animation:psBreath 3.4s ease-in-out infinite}
@keyframes psBreath{50%{opacity:.7}}
.ps-tw{transform-box:fill-box;transform-origin:center;animation:psTw 3s ease-in-out infinite}
@keyframes psTw{0%,100%{transform:scale(.3);opacity:.2}50%{transform:scale(1);opacity:1}}
</style>
</defs>

<g class="psl" style="--n:1">
<polygon points="100,22 168,61 168,139 100,178 32,139 32,61" fill="url(#psR)" opacity=".5" filter="url(#psS)"/>
</g>

<g class="psl" style="--n:3">
<polygon points="100,8 179.7,54 179.7,146 100,192 20.3,146 20.3,54" fill="url(#psBody)" stroke="url(#psR)" stroke-width="4" stroke-linejoin="round"/>
<polygon points="100,12.5 175.8,56.3 175.8,143.7 100,187.5 24.2,143.7 24.2,56.3" fill="none" stroke="url(#psEdge)" stroke-width="1.3"/>
<polygon points="100,20 169.3,60 169.3,140 100,180 30.7,140 30.7,60" fill="none" stroke="url(#psR2)" stroke-width="1.6" stroke-dasharray="3 5" opacity=".8"/>
<g filter="url(#psG)" fill="url(#psR)" stroke="#fff" stroke-opacity=".55">
<circle cx="179.7" cy="54" r="4"/><circle cx="179.7" cy="146" r="4"/><circle cx="20.3" cy="146" r="4"/><circle cx="20.3" cy="54" r="4"/>
</g>
</g>

<g class="psl" style="--n:5">
<g class="psr"><circle cx="100" cy="100" r="75" fill="none" stroke="url(#psR2)" stroke-width="1.4" stroke-dasharray="3 7" opacity=".75"/>
<g fill="#fff" filter="url(#psG)"><circle cx="175" cy="100" r="2.4"/><circle cx="62.5" cy="165" r="2.4"/><circle cx="62.5" cy="35" r="2.4"/></g></g>
<circle class="psq" cx="100" cy="100" r="69.5" fill="none" stroke="#8f7bff" stroke-width="2.6" stroke-dasharray="1 5.2" opacity=".5"/>
</g>

<g class="psl" style="--n:7">
<polygon points="100,34 157.2,67 157.2,133 100,166 42.8,133 42.8,67" fill="url(#psBody)" stroke="url(#psR)" stroke-width="2.6" stroke-linejoin="round"/>
<polygon points="100,38.5 153.3,69.2 153.3,130.8 100,161.5 46.7,130.8 46.7,69.2" fill="none" stroke="url(#psEdge)" stroke-width="1" opacity=".7"/>
<circle cx="100" cy="90" r="46" fill="url(#psHalo)"/>
</g>

<g class="psl" style="--n:9">
<g stroke="url(#psR)" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#psG)">
<path d="M45 100H68L76 108H84"/><path d="M155 100H132L124 92H116"/><path d="M100 36V54"/><path d="M100 164V142"/>
<path d="M56 70L70 82"/><path d="M144 70L130 82"/><path d="M56 130L70 118"/><path d="M144 130L130 118"/>
</g>
<g stroke="#e8feff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path class="ps-run" d="M45 100H68L76 108H84"/>
<path class="ps-run" style="animation-delay:-.9s" d="M155 100H132L124 92H116"/>
<path class="ps-run" style="animation-delay:-1.7s" d="M100 36V54"/>
<path class="ps-run" style="animation-delay:-2.4s" d="M100 164V142"/>
</g>
<g filter="url(#psG)">
<circle class="ps-node" cx="45" cy="100" r="3" fill="#2ef2ff"/>
<circle class="ps-node" style="animation-delay:-.6s" cx="155" cy="100" r="3" fill="#ff2bd6"/>
<circle class="ps-node" style="animation-delay:-1.2s" cx="100" cy="36" r="3" fill="#2ef2ff"/>
<circle class="ps-node" style="animation-delay:-1.8s" cx="100" cy="164" r="3" fill="#ff2bd6"/>
<circle class="ps-node" style="animation-delay:-.3s" cx="56" cy="70" r="2.6" fill="#8f7bff"/>
<circle class="ps-node" style="animation-delay:-.9s" cx="144" cy="70" r="2.6" fill="#8f7bff"/>
<circle class="ps-node" style="animation-delay:-1.5s" cx="56" cy="130" r="2.6" fill="#8f7bff"/>
<circle class="ps-node" style="animation-delay:-2.1s" cx="144" cy="130" r="2.6" fill="#8f7bff"/>
<circle cx="84" cy="108" r="2" fill="#2ef2ff"/><circle cx="116" cy="92" r="2" fill="#ff2bd6"/>
<circle cx="70" cy="82" r="2" fill="#2ef2ff"/><circle cx="130" cy="82" r="2" fill="#ff2bd6"/>
<circle cx="70" cy="118" r="2" fill="#2ef2ff"/><circle cx="130" cy="118" r="2" fill="#ff2bd6"/>
<circle cx="100" cy="54" r="2" fill="#2ef2ff"/><circle cx="100" cy="142" r="2" fill="#ff2bd6"/>
</g>
</g>

<g class="psl" style="--n:10">
<path d="M84 104C78 98 76 94 76 88A24 24 0 1 1 124 88C124 94 122 98 116 104C113 108 112 111 112 115H88C88 111 87 108 84 104Z" fill="#0a0c24"/>
<path class="ps-core" d="M84 104C78 98 76 94 76 88A24 24 0 1 1 124 88C124 94 122 98 116 104C113 108 112 111 112 115H88C88 111 87 108 84 104Z" fill="url(#psCore)" stroke="url(#psR)" stroke-width="3" stroke-linejoin="round" filter="url(#psG)"/>
<g class="ps-core" stroke="#d9fbff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#psG)">
<path d="M93 114V104L100 97L107 104V114"/><path d="M100 97V79"/><path d="M100 89L92 81"/><path d="M100 89L108 81"/>
</g>
<g fill="#fff" filter="url(#psG)"><circle cx="100" cy="79" r="2.6"/><circle cx="92" cy="81" r="2.2"/><circle cx="108" cy="81" r="2.2"/></g>
<rect x="89" y="118" width="22" height="5" rx="2.5" fill="url(#psPlate)" stroke="url(#psR2)" stroke-width="1.4"/>
<rect x="92" y="125" width="16" height="5" rx="2.5" fill="url(#psPlate)" stroke="url(#psR2)" stroke-width="1.4"/>
<rect x="96" y="132" width="8" height="4" rx="2" fill="url(#psR)"/>
</g>

<g class="psl" style="--n:12">
<g filter="url(#psG)"><polygon points="100,1 109,12 100,23 91,12" fill="url(#psR)" stroke="#fff" stroke-opacity=".55" stroke-width="1"/></g>
<polygon points="100,1 109,12 100,12" fill="#fff" opacity=".45"/><polygon points="100,12 91,12 100,23" fill="#05050f" opacity=".4"/>
<path d="M76 183H124L112 197H88Z" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="100" cy="190" r="2.4" fill="url(#psR2)"/>
<rect x="13" y="84" width="11" height="32" rx="5" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.2"/><path d="M18.5 91V109" stroke="#2ef2ff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
<rect x="176" y="84" width="11" height="32" rx="5" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.2"/><path d="M181.5 91V109" stroke="#ff2bd6" stroke-width="2" stroke-linecap="round" opacity=".9"/>
<g fill="#fff" filter="url(#psG)">
<path class="ps-tw" d="M150 48Q151.5 54 158 55Q151.5 56 150 62Q148.5 56 142 55Q148.5 54 150 48Z"/>
<path class="ps-tw" style="animation-delay:-1.4s" d="M50 140Q51 144 55 145Q51 146 50 150Q49 146 45 145Q49 144 50 140Z"/>
</g>
</g>

<g class="psl" style="--n:14">
<path d="M42.8 67L100 34L157.2 67V84Q100 104 42.8 84Z" fill="url(#psGlass)" opacity=".26"/>
<path d="M82 78A20 20 0 0 1 96 66" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="88" cy="74" rx="5" ry="2.5" transform="rotate(-30 88 74)" fill="#fff" opacity=".5"/>
<g clip-path="url(#psClip)" style="mix-blend-mode:screen"><rect class="psx" y="30" width="34" height="140" fill="url(#psSh)"/></g>
</g>
</svg>` },
  b2:    { title: "برنامه‌ریز چابک", active: true, tag: "برنامه‌ریزی هفتگی و بازبرنامه‌ریزی روزانه در شرایط غیرمنتظره", desc: "{name} عزیز، هم یاد گرفتی برنامه‌ی هفتگی‌ات را دقیق و منظم بچینی و هم یاد گرفتی وقتی یک اتفاق غیرمنتظره برنامه‌ی روز را به‌هم می‌ریزد، آرام و هوشمند آن را دوباره بازبرنامه‌ریزی کنی. این یعنی زمانت دست خودت است، نه دست شرایط؛ مهارتی که در درس، پروژه و زندگی هر روز به کارت می‌آید.", svg: `<svg class="bdg" viewBox="-16 -16 232 232" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="psR" gradientUnits="userSpaceOnUse" x1="20" y1="10" x2="180" y2="190"><stop offset="0" stop-color="#2ef2ff"/><stop offset=".55" stop-color="#8f7bff"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient>
<linearGradient id="psR2" gradientUnits="userSpaceOnUse" x1="180" y1="10" x2="20" y2="190"><stop offset="0" stop-color="#2ef2ff"/><stop offset=".55" stop-color="#8f7bff"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient>
<radialGradient id="psBody" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#1d2358"/><stop offset=".6" stop-color="#0b0d26"/><stop offset="1" stop-color="#05050f"/></radialGradient>
<radialGradient id="psCore"><stop offset="0" stop-color="#bff9ff" stop-opacity=".95"/><stop offset=".45" stop-color="#2ef2ff" stop-opacity=".4"/><stop offset="1" stop-color="#8f7bff" stop-opacity=".08"/></radialGradient>
<radialGradient id="psHalo" cx="100" cy="90" r="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2ef2ff" stop-opacity=".5"/><stop offset="1" stop-color="#2ef2ff" stop-opacity="0"/></radialGradient>
<linearGradient id="psGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="psPlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3478"/><stop offset="1" stop-color="#0a0b22"/></linearGradient>
<linearGradient id="psEdge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#8f7bff" stop-opacity=".2"/><stop offset="1" stop-color="#ff2bd6" stop-opacity=".55"/></linearGradient>
<linearGradient id="psSh"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="psClip"><polygon points="100,34 157.2,67 157.2,133 100,166 42.8,133 42.8,67"/></clipPath>
<filter id="psG" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="psS" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
<style>
.psl{transform:translate(calc(var(--mx)*var(--n)*1px),calc(var(--my)*var(--n)*1px - (1 - var(--asm))*var(--n)*1.4px))}
.psr{transform-origin:100px 100px;transform:rotate(calc(var(--rot)*1deg))}
.psq{transform-origin:100px 100px;transform:rotate(calc(var(--rot)*-1.4deg))}
.psx{transform:translateX(calc(var(--rot)*1.7px - 60px)) skewX(-20deg)}
.ps-run{stroke-dasharray:6 70;animation:psDash 3.4s linear infinite}
@keyframes psDash{from{stroke-dashoffset:0}to{stroke-dashoffset:-76}}
.ps-node{animation:psPulse 2.6s ease-in-out infinite}
@keyframes psPulse{50%{opacity:.4}}
.ps-core{animation:psBreath 3.4s ease-in-out infinite}
@keyframes psBreath{50%{opacity:.7}}
.ps-tw{transform-box:fill-box;transform-origin:center;animation:psTw 3s ease-in-out infinite}
@keyframes psTw{0%,100%{transform:scale(.3);opacity:.2}50%{transform:scale(1);opacity:1}}
</style>
<linearGradient id="plA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#fff3c4"/></linearGradient></defs>
<g class="psl" style="--n:1">
<polygon points="100,22 168,61 168,139 100,178 32,139 32,61" fill="url(#psR)" opacity=".5" filter="url(#psS)"/>
</g>


<g class="psl" style="--n:3">
<polygon points="100,8 179.7,54 179.7,146 100,192 20.3,146 20.3,54" fill="url(#psBody)" stroke="url(#psR)" stroke-width="4" stroke-linejoin="round"/>
<polygon points="100,12.5 175.8,56.3 175.8,143.7 100,187.5 24.2,143.7 24.2,56.3" fill="none" stroke="url(#psEdge)" stroke-width="1.3"/>
<polygon points="100,20 169.3,60 169.3,140 100,180 30.7,140 30.7,60" fill="none" stroke="url(#psR2)" stroke-width="1.6" stroke-dasharray="3 5" opacity=".8"/>
<g filter="url(#psG)" fill="url(#psR)" stroke="#fff" stroke-opacity=".55">
<circle cx="179.7" cy="54" r="4"/><circle cx="179.7" cy="146" r="4"/><circle cx="20.3" cy="146" r="4"/><circle cx="20.3" cy="54" r="4"/>
</g>
</g>


<g class="psl" style="--n:5">
<g class="psr"><circle cx="100" cy="100" r="75" fill="none" stroke="url(#psR2)" stroke-width="1.4" stroke-dasharray="3 7" opacity=".75"/>
<g fill="#fff" filter="url(#psG)"><circle cx="175" cy="100" r="2.4"/><circle cx="62.5" cy="165" r="2.4"/><circle cx="62.5" cy="35" r="2.4"/></g></g>
<circle class="psq" cx="100" cy="100" r="69.5" fill="none" stroke="#8f7bff" stroke-width="2.6" stroke-dasharray="1 5.2" opacity=".5"/>
</g>


<g class="psl" style="--n:7">
<polygon points="100,34 157.2,67 157.2,133 100,166 42.8,133 42.8,67" fill="url(#psBody)" stroke="url(#psR)" stroke-width="2.6" stroke-linejoin="round"/>
<polygon points="100,38.5 153.3,69.2 153.3,130.8 100,161.5 46.7,130.8 46.7,69.2" fill="none" stroke="url(#psEdge)" stroke-width="1" opacity=".7"/>
<circle cx="100" cy="90" r="46" fill="url(#psHalo)"/>
</g>


<g class="psl" style="--n:9"><circle cx="63.4" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><circle cx="75.6" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><circle cx="87.8" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><circle cx="100.0" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><circle cx="112.2" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><circle cx="124.4" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><circle cx="136.6" cy="66.2" r="1" fill="#bcc4ff" opacity=".55"/><rect x="58.9" y="71.1" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="59.7" y="71.9" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="71.1" y="71.1" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="71.9" y="71.9" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="83.3" y="71.1" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="95.5" y="71.1" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="96.3" y="71.9" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="107.7" y="71.1" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="108.5" y="71.9" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="119.9" y="71.1" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="132.1" y="71.1" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="58.9" y="83.3" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="59.7" y="84.1" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="71.1" y="83.3" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="83.3" y="83.3" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="84.1" y="84.1" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="95.5" y="83.3" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="96.3" y="84.1" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="107.7" y="83.3" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="119.9" y="83.3" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="120.7" y="84.1" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="132.1" y="83.3" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="58.9" y="95.5" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="71.1" y="95.5" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="71.9" y="96.3" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="83.3" y="95.5" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="84.1" y="96.3" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="95.5" y="95.5" width="9" height="9" rx="2.2" fill="#ff2bd6" filter="url(#psG)"/><path d="M97.5 97.0L100.5 100.0L99.1 101.5L102.5 103.5" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="107.7" y="95.5" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="108.5" y="96.3" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="119.9" y="95.5" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="132.1" y="95.5" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="132.9" y="96.3" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="58.9" y="107.7" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="59.7" y="108.5" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="71.1" y="107.7" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="71.9" y="108.5" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="83.3" y="107.7" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="95.5" y="107.7" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="107.7" y="107.7" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="108.5" y="108.5" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="119.9" y="107.7" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="120.7" y="108.5" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="132.1" y="107.7" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="58.9" y="119.9" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="71.1" y="119.9" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="71.9" y="120.7" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="83.3" y="119.9" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="84.1" y="120.7" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="95.5" y="119.9" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="107.7" y="119.9" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".13" stroke="#bcc4ff" stroke-opacity=".28" stroke-width=".6"/><rect x="119.9" y="119.9" width="9" height="9" rx="2.2" fill="#8f7bff" opacity=".88"/><rect x="120.7" y="120.7" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/><rect x="132.1" y="119.9" width="9" height="9" rx="2.2" fill="#2ef2ff" opacity=".88"/><rect x="132.9" y="120.7" width="7.4" height="2.4" rx="1.2" fill="#fff" opacity=".28"/></g>
<g class="psl" style="--n:11"><rect x="118.9" y="70.1" width="11" height="11" rx="3" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-dasharray="2.2 2" filter="url(#psG)"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M103 96C107 86 114 80 120 78" stroke="url(#plA)" stroke-width="3.6" filter="url(#psG)"/><path class="ps-run" d="M103 96C107 86 114 80 120 78" stroke="#fff" stroke-width="1.6"/></g><polygon points="124.6,76.5 121.4,81.2 119.3,74.6" fill="url(#plA)" filter="url(#psG)"/></g>
<g class="psl" style="--n:12"><g filter="url(#psG)"><circle cx="100" cy="12" r="11.5" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.4"/></g><circle cx="100" cy="12" r="8.2" fill="#0a0c24" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/><path d="M100 4.6v1.2M100 18.2v1.2M92.6 12h1.2M106.2 12h1.2" stroke="#8f7bff" stroke-width="1" stroke-linecap="round"/><path d="M100 12V6.4M100 12l4.2 2.4" stroke="#e8feff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="100" cy="12" r="1.3" fill="#2ef2ff"/>

<path d="M76 183H124L112 197H88Z" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="100" cy="190" r="2.4" fill="url(#psR2)"/>
<rect x="13" y="84" width="11" height="32" rx="5" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.2"/><path d="M18.5 91V109" stroke="#2ef2ff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
<rect x="176" y="84" width="11" height="32" rx="5" fill="url(#psPlate)" stroke="url(#psR)" stroke-width="2.2"/><path d="M181.5 91V109" stroke="#ff2bd6" stroke-width="2" stroke-linecap="round" opacity=".9"/>
<g fill="#fff" filter="url(#psG)">
<path class="ps-tw" d="M150 48Q151.5 54 158 55Q151.5 56 150 62Q148.5 56 142 55Q148.5 54 150 48Z"/>
<path class="ps-tw" style="animation-delay:-1.4s" d="M50 140Q51 144 55 145Q51 146 50 150Q49 146 45 145Q49 144 50 140Z"/>
</g>
</g>


<g class="psl" style="--n:14">
<path d="M42.8 67L100 34L157.2 67V84Q100 104 42.8 84Z" fill="url(#psGlass)" opacity=".26"/>


<g clip-path="url(#psClip)" style="mix-blend-mode:screen"><rect class="psx" y="30" width="34" height="140" fill="url(#psSh)"/></g>
</g>

</svg>` },
  b3:    { title: "", desc: "", active: false, svg: null },
  b4:    { title: "", desc: "", active: false, svg: null },
  b5:    { title: "", desc: "", active: false, svg: null },
  final: { title: "", desc: "", active: false, svg: null }
};

const STUDENTS = {
  "x7k2p9qa": { name: "آرین فروزان فرد",        earned: ['b1', 'b2'], note: "یکی از ویژگی‌هایی که در آرین به چشم میاد، ادب و خوش‌رفتاریشه. احترام به دیگران توی برخوردهاش کاملاً مشخصه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "m4t8ryn3": { name: "ابوالفضل خدری",           earned: [], note: "ابوالفضل از اون پسرهای باهوشیه که در کنار توانایی‌های ذهنیش، رفتار مؤدبانه و محترمانه‌ای هم داره.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "b9c2hw6e": { name: "ارشیا امیری",             earned: [], note: "چیزی که ارشیا رو متمایز می‌کنه، اهل عمل بودنشه؛ از اون افرادیه که بیشتر از حرف زدن، به انجام دادن کارها اهمیت می‌ده.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "q5v1zd8s": { name: "امیررضا جلالی اصفهان",    earned: [], note: "امیررضا رو می‌شه پسری فعال و پیگیر دونست که با جدیت در فعالیت‌ها شرکت می‌کنه و نسبت به کارهاش توجه خوبی داره.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "k2n7fe4j": { name: "امیررضا ورناصری",         earned: [], note: "از نظر رفتاری، امیررضا پسر بسیار مؤدب و محترمیه و برخورد خوبی با اطرافیانش داره.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "h8s3ug1r": { name: "امیرعلی پوریافر",         earned: [], note: "امیرعلی روحیه فعالی داره و از اون دسته افرادیه که وقتی کاری رو شروع می‌کنن، حرفه ای انجامش میدن.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "w6p9ta2m": { name: "امیرعلی شکیبا",           earned: [], note: "یکی از ویژگی‌های امیرعلی، روحیه قوی، فعال و پیگیرشه که در کنار اون، رفتار مؤدبانه و محترمانه‌ای هم داره.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "d3j5xc7b": { name: "آراد نظرزاده",            earned: [], note: "آراد از اون پسرهای خوش‌رفتار و محترمیه که ادب و احترامش در برخورد با دیگران به‌خوبی دیده می‌شه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "r1g8lq4n": { name: "آروین امیری",             earned: [], note: "در بین ویژگی‌های آروین، فعالیت و پیگیریش کاملاً به چشم میاد. معمولاً با انگیزه در فعالیت‌ها حضور پیدا می‌کنه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "t7e2ym9k": { name: "بهتاش رحیمی نیا",         earned: [], note: "بهتاش رو می‌شه پسری فهمیده و باادب دونست که در برخوردهاش می‌شه پختگی و درک خوبش رو دید. در ارتباط با دیگران توجه و دقت تحسین برانگیزی داره.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "z4u6oi3f": { name: "بهراد ناصری کریموند",     earned: [], note: "بهراد دانش‌آموز فعالیه که پیگیری خوبی در انجام کارها داره و مشارکتش همیشه به چشم میاد. همچنین مودب و محترمه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "c8f1bn5w": { name: "سامیار حاجتی",            earned: [], note: "یکی از ویژگی‌های جالب سامیار، مشارکت فعال و عملکرد خوبشه؛ پروژه هاش رو سریع و به نحو احسن انجام میده. همچنین مودب و محترمه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "y2m9kd7h": { name: "سهیل عساکره",             earned: [], note: "سهیل از اون دانش‌آموزهای درس‌خون و فعالیه که برای یادگیری و پیشرفت اهمیت زیادی قائله.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "e5a3rv8p": { name: "سورنا اسکندری",           earned: [], note: "سورنا پسری مؤدب و محترمه و در فعالیت ها مشارکت خوبی داره. حضورش در جمع و نحوه برخوردش با دیگران از ویژگی‌های مثبتشه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "u9l6sj2t": { name: "عباس زهریان نژاد",        earned: [], note: "چیزی که عباس رو جالب می‌کنه، ذهن خلاق و علاقه‌اش به دنیای اختراع و ساختن چیزهای جدیده. اهداف بزرگی هم در سر داره که شخصیت جالبی بهش داده.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "g3q7hx4c": { name: "علی ممبینی",              earned: [], note: "علی از اون پسرهای خوش‌صحبت و خوش‌برخوردیه که در کنار ارتباط خوبش با دیگران، پیگیری و ادب هم از ویژگی‌های بارزش هستن.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "p6w2ze9d": { name: "علیرضا سطوت",             earned: [], note: "در علیرضا می‌شه ترکیب خوبی از ادب و پیگیری رو دید. در انجام کارهاش هم توجه و مسئولیت‌پذیری خوبی از خودش نشون می‌ده.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "n8b4ka1v": { name: "علیرضا کاظمی",            earned: [], note: "یکی از ویژگی‌های بارز علیرضا، انرژی و شور و نشاط زیادشه. در کنار این روحیه پرانرژی، رفتار مؤدبانه‌ای هم از خودش نشون می‌ده.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "f1x5tm7y": { name: "محمدطاها خدادادی",        earned: [], note: "محمدطاها رو می‌شه پسری قوی، خوش‌رفتار و محترم دونست که ادب و برخورد خوبش از ویژگی‌های مشخص شخصیتشه.", dates: { b1: "1405/08/20", b2: "1405/09/27" } },
  "j7r9cw3g": { name: "مهراد بلادی موسوی",       earned: [], note: "علاقهٔ مهراد به تکنولوژی، ایده‌پردازی و داشتن اهداف بزرگ، از ویژگی‌های جالب اوست. در کنار این علاقه‌ها، پسری فعال و مؤدب هم هست.", dates: { b1: "1405/08/20", b2: "1405/09/27" } }
};