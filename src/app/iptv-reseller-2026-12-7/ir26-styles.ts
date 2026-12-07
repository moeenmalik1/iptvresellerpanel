// Scoped styles for the IPTV Reseller 2026 cornerstone page.
// All selectors are prefixed with `ir26-` so they cannot collide with the
// site-wide stylesheet or with the real Header/Footer components' own CSS.
export const IR26_CSS = `
.ir26{--ir26-bg:#0a0b1a;--ir26-violet:#8655f6;--ir26-indigo:#526cfb;--ir26-orange:#ff802f;--ir26-line:#292944;--ir26-green:#5ce5b0;--ir26-width:1190px;font-family:Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#f5f3ff;line-height:1.65;background:var(--ir26-bg)}
.ir26 *{box-sizing:border-box}
.ir26 a{text-decoration:none;color:inherit}
.ir26 button,.ir26 input,.ir26 select{font:inherit}
.ir26 button{cursor:pointer}
.ir26-wrap{max-width:var(--ir26-width);margin:auto;padding:0 25px}
.ir26-accent{background:linear-gradient(105deg,#a275ff,#5a7fff);background-clip:text;-webkit-background-clip:text;color:transparent}
.ir26-tiny{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#b3a4ea;font-weight:800}
.ir26-chip{display:inline-flex;align-items:center;gap:8px;border:1px solid #483372;background:#271b48;color:#c9b8ff;padding:6px 13px;border-radius:100px;font-size:12px;font-weight:800}
.ir26-chip b{color:var(--ir26-orange)}
.ir26-button{display:inline-flex;align-items:center;justify-content:center;gap:11px;padding:14px 21px;border-radius:11px;border:1px solid transparent;font-weight:800;font-size:14px;min-height:49px;transition:transform .2s,background .2s}
.ir26-button:hover{transform:translateY(-2px)}
.ir26-button.ir26-primary{background:linear-gradient(110deg,#8650f6,#3d84f8);color:white;box-shadow:0 12px 30px #503dfb35}
.ir26-button.ir26-outline{border-color:#504b77;color:#e9e5ff;background:#101226}
.ir26-button.ir26-outline:hover{background:#1b1b37}
.ir26-button.ir26-orange-button{background:#ff843c;color:#16101b}
.ir26-breadcrumb{position:relative;z-index:1;display:flex;gap:11px;align-items:center;font-size:12px;color:#938caa;padding:22px 25px 0}
.ir26-breadcrumb a:hover{color:#d8c9ff}
.ir26-hero{position:relative;overflow:hidden;border-bottom:1px solid #24253d;background:radial-gradient(ellipse at 15% 18%,#37166c6b,transparent 45%),radial-gradient(ellipse at 96% 64%,#0e3d8f48,transparent 44%),#0c0c1e}
.ir26-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:46px;align-items:center;min-height:650px;padding-top:40px;padding-bottom:98px;position:relative}
.ir26-hero h1{font-size:clamp(40px,5vw,67px);letter-spacing:-3.6px;line-height:1.08;margin:24px 0 24px;font-weight:850}
.ir26-hero-lead{font-size:17px;line-height:1.8;color:#c3c2d4;max-width:590px;margin:0 0 22px}
.ir26-hero-alt{font-size:13px;max-width:575px;color:#9a99b8;line-height:1.75}
.ir26-hero-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:27px}
.ir26-hero-micro{display:flex;gap:18px;flex-wrap:wrap;margin-top:30px;color:#ada9c6;font-size:12px}
.ir26-hero-micro span:before{content:'\\2713';color:var(--ir26-green);margin-right:8px}
.ir26-dashboard{position:relative;border:1px solid #3c3564;border-radius:19px;background:#0c0e1d;box-shadow:0 30px 85px #0007,0 0 100px #5e42c51a;padding:14px;transform:perspective(900px) rotateY(-3deg)}
.ir26-dash-window{background:#0f1224;border:1px solid #282746;border-radius:12px;overflow:hidden}
.ir26-dash-top{padding:12px 15px;display:flex;align-items:center;gap:6px;border-bottom:1px solid #292940}
.ir26-dot{width:8px;height:8px;border-radius:99px;background:#ff5c61}
.ir26-dot:nth-child(2){background:#efb438}
.ir26-dot:nth-child(3){background:#43ce86}
.ir26-dash-url{margin-left:12px;background:#1a1c30;flex:1;border-radius:4px;padding:4px 8px;color:#7d8aaf;font-size:10px;overflow:hidden;white-space:nowrap}
.ir26-dash-body{padding:17px}
.ir26-dash-title{font-size:12px;color:#f2eeff;font-weight:800;display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.ir26-dash-title span{color:#8672d9;font-size:10px}
.ir26-dash-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.ir26-dash-stat{padding:13px 10px;border:1px solid #2a2b4c;border-radius:8px;background:#181a30;min-width:0}
.ir26-dash-stat small{font-size:9px;color:#939bbb;display:block}
.ir26-dash-stat strong{font-size:20px;color:#a075ff}
.ir26-dash-stat:nth-child(2) strong{color:#538cff}
.ir26-dash-stat:nth-child(3) strong{color:#6ae0ad}
.ir26-dash-label{font-size:9px;margin:18px 0 8px;color:#a5a7c7;text-transform:uppercase;letter-spacing:1px}
.ir26-dash-table{border:1px solid #282b46;border-radius:9px;overflow:hidden}
.ir26-dash-tr{display:grid;grid-template-columns:1.4fr 1fr .8fr .65fr;gap:6px;align-items:center;padding:11px 10px;font-size:10px;color:#9da1c3;border-bottom:1px solid #22243b}
.ir26-dash-tr:last-child{border:0}
.ir26-dash-tr.ir26-head{color:#666e94;background:#18192c;font-size:9px}
.ir26-dash-ok{color:#68d3ac;background:#133a31;border-radius:4px;padding:2px 5px;width:max-content}
.ir26-dash-controls{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:13px}
.ir26-dash-controls span{font-size:9px;color:#c2b5f2;text-align:center;border-radius:5px;padding:8px 3px;background:#262042;border:1px solid #413464}
.ir26-dash-ribbon{position:absolute;right:-18px;bottom:-24px;background:linear-gradient(120deg,#ff903e,#ed5a2d);color:#180b12;box-shadow:0 15px 35px #0007;border-radius:13px;padding:14px 17px;font-size:12px;font-weight:850}
.ir26-dash-ribbon small{display:block;font-size:10px;opacity:.8}
.ir26-metric-strip{background:#100e21;border-bottom:1px solid var(--ir26-line)}
.ir26-metrics{display:grid;grid-template-columns:repeat(4,1fr);padding-top:22px;padding-bottom:22px}
.ir26-metric{padding:0 24px;border-right:1px solid #2c2843;display:flex;gap:13px;align-items:center}
.ir26-metric:first-child{padding-left:0}
.ir26-metric:last-child{border:0}
.ir26-emoji{font-size:23px}
.ir26-metric b{font-size:14px;display:block}
.ir26-metric span{display:block;font-size:11px;color:#9c9ab6}
.ir26-section{padding:95px 0}
.ir26-section.ir26-soft{background:linear-gradient(180deg,#111126,#0c0e1c);border-block:1px solid #252641}
.ir26-section-head{max-width:740px;margin-bottom:34px}
.ir26-section-head.ir26-center{margin:0 auto 39px;text-align:center}
.ir26-section h2{font-size:clamp(29px,3.4vw,43px);letter-spacing:-1.6px;line-height:1.2;margin:11px 0 14px}
.ir26-section-head p{color:#acabc4;font-size:15px;line-height:1.85;margin:0}
.ir26-split{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.ir26-prose p{color:#b4b4cb;font-size:15px;margin:0 0 18px;line-height:1.9}
.ir26-quote{border-left:3px solid var(--ir26-orange);padding:15px 20px;background:#1e1a30;border-radius:0 11px 11px 0;color:#e5dfff;margin:22px 0;font-size:14px}
.ir26-flow-steps{display:grid;gap:13px}
.ir26-flow-step{display:flex;gap:16px;padding:18px;background:#18192f;border:1px solid #302e4c;border-radius:14px}
.ir26-flow-number{width:37px;height:37px;flex-shrink:0;border-radius:10px;display:grid;place-items:center;background:#322158;color:#bda6ff;font-weight:850}
.ir26-flow-step strong{display:block;font-size:14px}
.ir26-flow-step p{font-size:12px;margin:4px 0 0;color:#aaaac5}
.ir26-panel-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ir26-panel-card{background:linear-gradient(150deg,#1b1b37,#111527);border:1px solid #353051;border-radius:18px;padding:23px;transition:transform .2s,border-color .2s}
.ir26-panel-card:hover{transform:translateY(-4px);border-color:#7155b8}
.ir26-panel-icon{width:42px;height:42px;border-radius:12px;background:#302250;display:grid;place-items:center;font-size:21px}
.ir26-panel-card h3{font-size:18px;letter-spacing:-.4px;margin:17px 0 8px}
.ir26-panel-card p{color:#abaac3;font-size:12px;line-height:1.75;min-height:65px}
.ir26-panel-card a{font-size:12px;color:#b79eff;font-weight:850}
.ir26-panel-card a:hover{color:#e4c9ff}
.ir26-panel-card .ir26-tag{font-size:10px;background:#222b44;color:#9eb8fb;border-radius:50px;padding:3px 9px;display:inline-block;margin-top:8px}
.ir26-inline-note{background:#201b30;color:#bfb2d2;border:1px solid #44365b;padding:14px 18px;border-radius:12px;font-size:12px;margin-top:23px}
.ir26-comparison{overflow:auto;border:1px solid #34304a;border-radius:15px}
.ir26-comparison table{border-collapse:collapse;width:100%;min-width:640px}
.ir26-comparison th,.ir26-comparison td{padding:18px 17px;text-align:left;border-bottom:1px solid #2b2943;font-size:13px}
.ir26-comparison th{font-size:11px;letter-spacing:.7px;color:#aca1d7;background:#201c34;text-transform:uppercase}
.ir26-comparison td{color:#c6c4da}
.ir26-comparison tr:last-child td{border-bottom:0}
.ir26-comparison td:first-child{color:white;font-weight:750}
.ir26-pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}
.ir26-price-card{padding:30px;border-radius:19px;background:#16162b;border:1px solid #39314f;position:relative}
.ir26-price-card.ir26-featured{border-color:#8260ea;background:linear-gradient(150deg,#281d4d,#13162c);box-shadow:0 0 45px #673ce221}
.ir26-popular{position:absolute;top:-13px;right:21px;background:linear-gradient(90deg,#9157ff,#4f86f9);padding:5px 12px;border-radius:50px;font-size:10px;font-weight:850}
.ir26-price-card .ir26-tier{font-size:12px;color:#bba4f5;text-transform:uppercase;letter-spacing:1px;font-weight:800}
.ir26-price-card h3{font-size:24px;letter-spacing:-.8px;margin:12px 0 0}
.ir26-price-card .ir26-cost{font-size:35px;font-weight:850;margin:15px 0 4px;letter-spacing:-1px}
.ir26-price-card .ir26-cost small{font-size:13px;color:#a3a0bf;font-weight:500;letter-spacing:0}
.ir26-price-card p{font-size:12px;color:#adaac3;min-height:48px}
.ir26-price-card ul{border-top:1px solid #36304d;padding:18px 0 4px;list-style:none;margin:15px 0}
.ir26-price-card li{font-size:12px;color:#c7c1d7;margin-bottom:11px}
.ir26-price-card li:before{content:'\\2713';color:#7bdfb0;margin-right:9px}
.ir26-price-card .ir26-button{width:100%}
.ir26-calculator{border:1px solid #3c345e;background:radial-gradient(ellipse at 100% 0,#312063,#17172e 60%);border-radius:20px;padding:27px;display:grid;grid-template-columns:1fr 1fr;gap:25px;align-items:center}
.ir26-calc-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ir26-field label{display:block;color:#bbb5d2;font-size:11px;font-weight:750;margin-bottom:7px}
.ir26-field input,.ir26-field select{width:100%;background:#0e1021;color:#fff;border:1px solid #484263;border-radius:9px;padding:12px}
.ir26-calc-result{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ir26-calc-metric{padding:16px;background:#15152c;border:1px solid #333052;border-radius:12px}
.ir26-calc-metric small{color:#a6a2c4;font-size:10px;display:block}
.ir26-calc-metric strong{font-size:21px;display:block;letter-spacing:-.6px}
.ir26-calc-metric:nth-child(3) strong{color:#79e0b5}
.ir26-calc-note{grid-column:1/-1;color:#9c9ab7;font-size:11px;margin:0}
.ir26-guide-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
.ir26-guide-card{background:#18172e;border:1px solid #36314f;border-radius:17px;padding:26px}
.ir26-guide-card h3{margin:0 0 12px;font-size:20px}
.ir26-guide-card p{color:#aba9c4;font-size:13px;line-height:1.9}
.ir26-guide-card a{font-size:12px;color:#b9a8ff;font-weight:800}
.ir26-checks{display:grid;grid-template-columns:repeat(2,1fr);gap:13px}
.ir26-check-item{display:flex;gap:12px;background:#17182e;border:1px solid #302d4a;padding:15px;border-radius:12px;font-size:13px;color:#cfcee0}
.ir26-check-item span{color:#81e0bb;font-weight:900}
.ir26-region-tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}
.ir26-tab{background:#1b1a34;border:1px solid #3a3554;color:#bebbd5;border-radius:100px;padding:8px 15px;font-size:12px;font-weight:750}
.ir26-tab.ir26-active{background:#37245d;color:#fff;border-color:#8754df}
.ir26-region-panel{background:#19192e;border:1px solid #37314e;border-radius:15px;padding:24px}
.ir26-region-panel h3{margin:0 0 8px}
.ir26-region-panel p{color:#afadc6;font-size:14px;line-height:1.85;margin:0}
.ir26-faq-list{display:grid;gap:11px;max-width:880px;margin:auto}
.ir26-faq-list details{background:#18182d;border:1px solid #37314b;border-radius:13px;padding:0 19px}
.ir26-faq-list summary{list-style:none;cursor:pointer;font-weight:760;padding:20px 0;display:flex;justify-content:space-between;gap:16px;font-size:14px}
.ir26-faq-list summary::-webkit-details-marker{display:none}
.ir26-faq-list summary:after{content:'+';font-size:21px;color:#b499f5;line-height:1}
.ir26-faq-list details[open] summary:after{content:'\\2212'}
.ir26-faq-list p{border-top:1px solid #32304c;color:#aaa9c5;font-size:13px;margin:0;padding:16px 0 22px;line-height:1.9}
.ir26-cta-section{padding:85px 0;background:radial-gradient(ellipse at 20% 20%,#4d236866,transparent 55%),linear-gradient(120deg,#16112e,#111934);border-top:1px solid #3c2f56;border-bottom:1px solid #342e4c}
.ir26-cta-box{display:flex;justify-content:space-between;gap:35px;align-items:center}
.ir26-cta-box h2{font-size:clamp(30px,3.5vw,46px);max-width:660px;line-height:1.15;letter-spacing:-1.4px;margin:12px 0}
.ir26-cta-box p{color:#b8b1ca;margin:0;max-width:600px}
.ir26-cta-right{display:grid;gap:11px;min-width:240px}
.ir26-cta-right small{text-align:center;color:#baa8d6}
.ir26-related{background:#0f1023}
.ir26-related-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ir26-related-grid a{border:1px solid #373051;background:#18172c;padding:22px;border-radius:15px;display:flex;flex-direction:column;gap:7px;transition:transform .15s,border-color .15s}
.ir26-related-grid a:hover{border-color:#9571e9;transform:translateY(-2px)}
.ir26-related-grid span{font-size:10px;color:#ba96fa;letter-spacing:1.2px;text-transform:uppercase}
.ir26-related-grid strong{font-size:15px}
.ir26-related-grid small{color:#a8a5c1;font-size:12px}
@media(max-width:1040px){.ir26-hero-grid{gap:27px}.ir26-hero h1{font-size:50px}.ir26-dash-stat strong{font-size:16px}}
@media(max-width:800px){.ir26-hero-grid,.ir26-split,.ir26-calculator{grid-template-columns:1fr}.ir26-hero-grid{padding-top:30px;padding-bottom:70px;min-height:auto}.ir26-hero h1{font-size:clamp(42px,8vw,65px)}.ir26-dashboard{max-width:580px;margin:25px auto 0;width:100%}.ir26-metrics{grid-template-columns:repeat(2,1fr);gap:20px}.ir26-metric:nth-child(2){border:0}.ir26-metric:nth-child(3){padding-left:0}.ir26-panel-grid,.ir26-pricing-grid{grid-template-columns:repeat(2,1fr)}.ir26-pricing-grid .ir26-price-card:last-child{grid-column:1/-1}.ir26-cta-box{flex-direction:column;align-items:start}.ir26-cta-right{width:100%}.ir26-section{padding:68px 0}.ir26-related-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:570px){.ir26-wrap{padding:0 17px}.ir26-hero h1{font-size:42px;letter-spacing:-2px}.ir26-hero-lead{font-size:15px}.ir26-hero-ctas{flex-direction:column}.ir26-hero-ctas .ir26-button{width:100%}.ir26-hero-micro{gap:9px;font-size:11px}.ir26-dashboard{transform:none}.ir26-dash-ribbon{right:6px;bottom:-19px}.ir26-dash-stat{padding:9px 6px}.ir26-dash-stat strong{font-size:14px}.ir26-dash-tr{font-size:8px;padding:9px 5px}.ir26-metric{padding:0 10px}.ir26-metrics{gap:16px}.ir26-panel-grid,.ir26-pricing-grid,.ir26-guide-grid,.ir26-checks,.ir26-calc-fields,.ir26-calc-result,.ir26-related-grid{grid-template-columns:1fr}.ir26-pricing-grid .ir26-price-card:last-child{grid-column:auto}.ir26-section h2{font-size:30px}.ir26-cta-box h2{font-size:34px}.ir26-dashboard .ir26-dash-label{margin-top:11px}}
@media(prefers-reduced-motion:reduce){.ir26 *,.ir26 *:before,.ir26 *:after{transition:none!important}}
`;
