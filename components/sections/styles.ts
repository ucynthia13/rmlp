// All styles, scoped to .mfl-*. Colours come from the palette CSS variables
// that the root element sets, so the `palette` prop reaches everything.
export const MFL_CSS = `
.mfl-root{position:relative;background:var(--mfl-frame);color:var(--mfl-ink);padding:14px 14px 0;overflow-x:clip;font-family:"Inter Tight","Inter","Geist",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;line-height:1.4;font-feature-settings:"ss01","cv11"}
.mfl-root :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
.mfl-root :where(a){color:inherit;text-decoration:none}
.mfl-root :where(p,h1,h2,h3,ul){margin:0;padding:0}
.mfl-root :where(ul){list-style:none}
.mfl-root :where(input,select){font:inherit;color:inherit}
.mfl-root :where(button,a,input,select,[tabindex]):focus-visible{outline:2px solid var(--mfl-glow);outline-offset:2px;border-radius:6px}
.mfl-svg{display:block;max-width:none;flex:none}

/* ---- buttons ---- */
.mfl-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 22px;border-radius:3px;font-size:14px;font-weight:500;letter-spacing:-.01em;transition:transform .25s cubic-bezier(.2,.8,.2,1),background-color .25s,box-shadow .25s,color .25s;white-space:nowrap}
.mfl-btn:active{transform:scale(.97)}
.mfl-btn--sm{height:38px;padding:0 18px;font-size:13px}
.mfl-btn--brand{background:var(--mfl-brand);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 1px 2px rgba(0,0,0,.18)}
.mfl-btn--brand:hover{background:color-mix(in srgb,var(--mfl-brand) 86%,#000);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 22px -8px color-mix(in srgb,var(--mfl-brand) 70%,transparent)}
.mfl-btn--white{background:#fff;color:var(--mfl-ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.mfl-btn--white:hover{box-shadow:0 8px 22px -10px rgba(0,0,0,.35)}
.mfl-btn--cream{background:var(--mfl-cream);color:var(--mfl-night)}
.mfl-btn--cream:hover{background:#fff}
.mfl-btn--ghost{color:var(--mfl-cream);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mfl-cream) 30%,transparent)}
.mfl-btn--ghost:hover{box-shadow:inset 0 0 0 1px var(--mfl-cream)}
.mfl-btn--wide{width:100%}
.mfl-btn[disabled]{opacity:.7;cursor:progress}

/* ---- nav ---- */
.mfl-nav{position:sticky;top:0;z-index:40;display:flex;justify-content:space-between;align-items:flex-start;padding:10px 10px 0;height:58px;margin-bottom:-58px;pointer-events:none}
.mfl-nav>*{pointer-events:auto}
.mfl-nav-l{position:relative}
.mfl-nav-r{display:flex;gap:6px}
.mfl-root[data-scrolled] .mfl-nav{padding-top:8px}
.mfl-root[data-scrolled] .mfl-logo-pill,.mfl-root[data-scrolled] .mfl-nav-r .mfl-btn{box-shadow:0 10px 30px -12px rgba(0,0,0,.45)}
.mfl-logo-pill{display:flex;align-items:center;gap:20px;height:38px;padding:0 4px 0 10px;border-radius:5px;background:color-mix(in srgb,var(--mfl-paper) 70%,#c9c2b4);backdrop-filter:blur(8px);transition:box-shadow .3s}
.mfl-logo{display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:600;letter-spacing:-.03em;color:var(--mfl-ink)}
.mfl-logo-mark{display:grid;place-items:center;width:20px;height:20px;border-radius:5px;background:var(--mfl-ink)}
.mfl-dot{color:var(--mfl-brand)}
.mfl-burger{position:relative;width:30px;height:30px;border-radius:3px;background:var(--mfl-brand);display:grid;place-items:center;transition:background-color .2s}
.mfl-burger i{position:absolute;left:9px;right:9px;height:1.4px;background:#fff;border-radius:2px;transition:transform .3s cubic-bezier(.2,.8,.2,1),top .3s}
.mfl-burger i:nth-child(1){top:12px}
.mfl-burger i:nth-child(2){top:17px}
.mfl-burger.is-open i:nth-child(1){top:14.5px;transform:rotate(45deg)}
.mfl-burger.is-open i:nth-child(2){top:14.5px;transform:rotate(-45deg)}
.mfl-dropdown{position:absolute;left:0;top:44px;width:260px;padding:6px;border-radius:8px;background:var(--mfl-night);color:var(--mfl-cream);box-shadow:0 24px 60px -20px rgba(0,0,0,.6);transform-origin:top left;animation:mfl-pop .28s cubic-bezier(.2,.8,.2,1)}
.mfl-dropdown li{animation:mfl-rise .35s cubic-bezier(.2,.8,.2,1) backwards}
.mfl-dropdown a{display:flex;align-items:center;gap:12px;padding:12px 12px;border-radius:5px;font-size:20px;letter-spacing:-.03em;transition:background-color .2s}
.mfl-dropdown a svg{margin-left:auto;opacity:0;transform:translate(-4px,4px);transition:opacity .2s,transform .25s}
.mfl-dropdown a:hover{background:rgba(255,255,255,.06)}
.mfl-dropdown a:hover svg{opacity:1;transform:none}
.mfl-dd-n{font-size:10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;opacity:.45;letter-spacing:0}
.mfl-dd-foot{display:flex;align-items:center;gap:8px;margin-top:4px;padding:10px 12px 6px;border-top:1px solid rgba(255,255,255,.08);font-size:11px;opacity:.6}
.mfl-live{width:6px;height:6px;border-radius:50%;background:#7bd389;box-shadow:0 0 0 0 rgba(123,211,137,.6);animation:mfl-ping 2s infinite}

/* ---- hero ---- */
.mfl-hero{position:relative;display:flex;flex-direction:column;background:var(--mfl-paper);border-radius:4px 4px 0 0;overflow:hidden;isolation:isolate}
.mfl-hero-head{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;padding:96px 20px 0}
.mfl-backer{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--mfl-ink);margin-bottom:22px}
.mfl-backer b{font-weight:500}
.mfl-backer-mark{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:2px;background:var(--mfl-brand);color:#fff;font-size:10px;font-weight:700;margin-left:2px}
.mfl-h1{font-size:clamp(42px,6.2vw,92px);line-height:.98;font-weight:400;letter-spacing:-.055em;color:var(--mfl-ink)}
.mfl-line{display:block}
.mfl-mute{color:var(--mfl-muted)}
.mfl-h1 .mfl-line:nth-child(1){animation-delay:120ms}
.mfl-h1 .mfl-line:nth-child(2){animation-delay:190ms}
.mfl-sub{max-width:300px;margin-top:22px;font-size:14px;line-height:1.45;color:var(--mfl-muted)}
.mfl-cta-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:22px}
.mfl-in{animation:mfl-rise .9s cubic-bezier(.2,.8,.2,1) backwards}
.mfl-hero-foot{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:auto;padding:64px 20px 24px}

/* ---- hero stat cards ---- */
.mfl-stat{min-width:0;padding:12px;border:1px solid color-mix(in srgb,var(--mfl-cream) 18%,transparent);border-radius:12px;background:var(--mfl-card);color:var(--mfl-cream);box-shadow:0 12px 28px -18px rgba(0,0,0,.45)}
.mfl-stat-top{display:flex;justify-content:space-between;gap:8px}
.mfl-stat-t{font-size:12px;font-weight:500;letter-spacing:-.01em}
.mfl-stat-d{font-size:9.5px;opacity:.55;margin-top:2px}
.mfl-stat-tools{display:flex;align-items:flex-start;gap:4px}
.mfl-ico{display:grid;place-items:center;width:22px;height:22px;border-radius:4px;background:rgba(255,255,255,.08)}
.mfl-stat-amt{font-size:22px;letter-spacing:-.03em;margin-top:12px;color:var(--mfl-cream);animation:mfl-swap .45s cubic-bezier(.2,.8,.2,1)}
.mfl-stat-chg{display:flex;align-items:center;gap:6px;font-size:10px;margin-top:6px;color:color-mix(in srgb,var(--mfl-cream) 60%,transparent)}
.mfl-chg{display:inline-flex;align-items:center;gap:4px;padding:3px 6px;border-radius:3px;background:color-mix(in srgb,var(--mfl-brand) 70%,#fff 6%);color:#fff;font-weight:500}
.mfl-chg.is-down{background:rgba(255,255,255,.1)}
.mfl-stat-split{display:flex;align-items:center;gap:12px;margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.07)}
.mfl-donut circle:first-child{stroke:rgba(255,255,255,.08)}
.mfl-donut{flex:none}
.mfl-arc{transition:stroke-width .25s,opacity .25s;cursor:pointer}
.mfl-arc.is-dim{opacity:.35}
.mfl-donut-t{font-size:9px;fill:var(--mfl-cream);font-weight:500}
.mfl-legend{flex:1;min-width:0}
.mfl-legend-h{font-size:9.5px;font-weight:500;margin-bottom:5px;color:var(--mfl-cream)}
.mfl-legend ul{display:grid;grid-template-columns:1fr 1fr;gap:4px 8px}
.mfl-legend li{display:grid;grid-template-columns:6px 1fr;column-gap:5px;font-size:8.5px;line-height:1.25;transition:opacity .25s;cursor:default}
.mfl-legend li.is-dim{opacity:.35}
.mfl-legend li i{width:6px;height:6px;border-radius:50%;margin-top:2px}
.mfl-legend li span{opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mfl-legend li b{grid-column:2;font-weight:500}

/* ---- menu select ---- */
.mfl-menu{position:relative}
.mfl-menu-btn{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 7px;border-radius:4px;font-size:10px;white-space:nowrap;transition:background-color .2s}
.mfl-menu--dark .mfl-menu-btn{background:rgba(255,255,255,.1);color:var(--mfl-cream)}
.mfl-menu--dark .mfl-menu-btn:hover{background:rgba(255,255,255,.18)}
.mfl-menu--light .mfl-menu-btn{height:26px;background:#fff;color:#1c1412;box-shadow:inset 0 0 0 1px rgba(0,0,0,.09);font-size:11px}
.mfl-menu--light .mfl-menu-btn:hover{box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}
.mfl-chev{transition:transform .25s}
.mfl-chev.is-open{transform:rotate(180deg)}
.mfl-menu-list{position:absolute;right:0;top:calc(100% + 4px);z-index:20;min-width:120px;padding:4px;border-radius:7px;outline:none;animation:mfl-pop .2s cubic-bezier(.2,.8,.2,1);transform-origin:top right}
.mfl-menu--dark .mfl-menu-list{background:#1d0d0b;color:var(--mfl-cream);box-shadow:0 16px 40px -10px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.06)}
.mfl-menu--light .mfl-menu-list{background:#fff;color:#1c1412;box-shadow:0 16px 40px -10px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.06)}
.mfl-menu-opt{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 8px;border-radius:4px;font-size:11px;cursor:pointer}
.mfl-menu--dark .mfl-menu-opt.is-active{background:rgba(255,255,255,.08)}
.mfl-menu--light .mfl-menu-opt.is-active{background:#f2efe9}

/* ---- night ---- */
.mfl-night{display:block;background:var(--mfl-night);color:var(--mfl-cream);padding:0 10px}
.mfl-about{padding:110px 16px 40px;text-align:center}
.mfl-badge{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 9px;border-radius:3px;background:var(--mfl-cream);color:var(--mfl-night);font-size:10.5px;font-weight:500;text-transform:uppercase;letter-spacing:.02em}
.mfl-badge--light{background:var(--mfl-paper);color:var(--mfl-ink)}
.mfl-statement{max-width:1000px;margin:40px auto 0;font-size:clamp(28px,3.9vw,54px);line-height:1.12;letter-spacing:-.04em;font-weight:400}
.mfl-w{color:color-mix(in srgb,var(--mfl-cream) 32%,transparent);transition:color .5s}
.mfl-w.is-on{color:var(--mfl-cream)}
.mfl-trio{display:inline-flex;vertical-align:-.12em;margin:0 .1em;opacity:.45;transition:opacity .5s}
.mfl-trio.is-on{opacity:1}
.mfl-trio i{display:grid;place-items:center;width:1.05em;height:.95em;border-radius:.2em;font-style:normal;transition:transform .45s cubic-bezier(.3,1.6,.4,1)}
.mfl-trio i:nth-child(1){background:var(--mfl-brand);z-index:3}
.mfl-trio i:nth-child(2){background:#c9aeb6;margin-left:-.28em;z-index:2}
.mfl-trio i:nth-child(3){background:var(--mfl-cream);margin-left:-.28em;z-index:1}
.mfl-trio i svg{width:.5em;height:.5em}
.mfl-trio:hover i:nth-child(1){transform:translate(-.12em,-.06em) rotate(-8deg)}
.mfl-trio:hover i:nth-child(3){transform:translate(.12em,-.06em) rotate(8deg)}
.mfl-stats{display:grid;grid-template-columns:repeat(3,1fr);max-width:1180px;margin:110px auto 0}
.mfl-statnum{padding:16px 12px 22px}
.mfl-statnum+.mfl-statnum{border-left:1px solid color-mix(in srgb,var(--mfl-cream) 22%,transparent)}
.mfl-statnum-v{font-size:clamp(38px,4.2vw,58px);font-weight:300;letter-spacing:-.04em;font-variant-numeric:tabular-nums;line-height:1}
.mfl-statnum-l{margin-top:16px;font-size:14px;color:color-mix(in srgb,var(--mfl-cream) 70%,transparent)}

/* ---- features ---- */
.mfl-feat{position:relative;margin:90px auto 0;max-width:1440px;border-radius:18px;overflow:hidden;isolation:isolate;--mfl-sx:80%;--mfl-sy:10%}
.mfl-feat-bg{position:absolute;inset:0;z-index:-1}
.mfl-satin{position:absolute;inset:0;width:100%;height:100%}
.mfl-satin-a{animation:mfl-satin-a 18s ease-in-out infinite alternate;transform-origin:50% 50%}
.mfl-satin-b{animation:mfl-satin-b 14s ease-in-out infinite alternate;transform-origin:0 50%}
.mfl-satin-c{animation:mfl-satin-b 16s ease-in-out infinite alternate-reverse;transform-origin:100% 50%}
.mfl-feat-light{position:absolute;inset:0;background:radial-gradient(520px circle at var(--mfl-sx) var(--mfl-sy),color-mix(in srgb,var(--mfl-sat-light) 20%,transparent),transparent 60%);mix-blend-mode:screen;transition:background .2s}
.mfl-feat-in{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:64px 20px 72px}
.mfl-h2{margin-top:22px;font-size:clamp(34px,4.2vw,58px);line-height:1;letter-spacing:-.05em;font-weight:400;color:var(--mfl-cream)}
.mfl-h2 .mfl-mute{color:color-mix(in srgb,var(--mfl-cream) 50%,transparent)}
.mfl-feat-sub{margin-top:16px;font-size:14px;color:color-mix(in srgb,var(--mfl-cream) 72%,transparent);max-width:420px}
.mfl-fcards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:44px;width:100%}
.mfl-fcard{width:auto;padding:8px 8px 22px;border-radius:6px;background:var(--mfl-cream);color:var(--mfl-ink);box-shadow:0 40px 70px -40px rgba(0,0,0,.8);transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s}
.mfl-fcard:hover{transform:translateY(-6px);box-shadow:0 50px 80px -40px rgba(0,0,0,.9)}
.mfl-fmedia{position:relative;height:300px;border-radius:4px;overflow:hidden;display:grid;place-items:center;isolation:isolate}
.mfl-health-panel{position:relative;width:min(calc(100% - 28px),330px);padding:16px;border:1px solid rgba(98,58,72,.1);border-radius:8px;background:rgba(255,250,250,.94);color:#30232a;text-align:left;box-shadow:0 24px 50px -24px rgba(49,26,37,.4);backdrop-filter:blur(8px)}
.mfl-health-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding-bottom:13px;border-bottom:1px solid #eee2e5}
.mfl-health-k{font-size:12px;font-weight:600;letter-spacing:-.02em}
.mfl-health-caption{margin-top:3px;font-size:9px;color:#907c83}
.mfl-health-live{padding:4px 7px;border-radius:999px;background:#f1e1e4;color:#815360;font-size:8px;font-weight:600}
.mfl-health-row{display:flex;align-items:center;gap:8px;padding:12px 0;border-bottom:1px solid #f1e8ea;font-size:9.5px}
.mfl-health-dot{width:7px;height:7px;border-radius:50%;background:#a96878;box-shadow:0 0 0 3px #f4e8ea}
.mfl-health-row b{margin-left:auto;color:#795963;font-size:8px;font-weight:500}
.mfl-health-foot{margin-top:11px;color:#927f86;font-size:8px}
.mfl-risk-item{display:flex;align-items:center;gap:9px;margin-top:12px;padding:10px;border-radius:6px;background:#f8eff0}
.mfl-risk-pulse{width:7px;height:7px;flex:none;border-radius:50%;background:#b16f7e;box-shadow:0 0 0 4px #f0dfe3}
.mfl-risk-item div{display:flex;flex:1;flex-direction:column;gap:3px}
.mfl-risk-item b{font-size:9px;font-weight:600}
.mfl-risk-item div span{font-size:8px;color:#907c83}
.mfl-risk-mark{display:grid;place-items:center;width:22px;height:22px;border-radius:6px;background:#f1e1e4;color:#a96878;font-size:17px}
.mfl-risk-chevron{color:#a96878;font-size:13px}
.mfl-fmedia .mfl-satin{z-index:-2}
.mfl-flare{position:absolute;z-index:-1;right:-30px;top:-40px;width:160px;height:220px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--mfl-glow) 85%,transparent),color-mix(in srgb,var(--mfl-glow) 30%,transparent) 50%,transparent);filter:blur(6px);transform:rotate(24deg);animation:mfl-flare 7s ease-in-out infinite alternate}
.mfl-flare--r{left:-40px;right:auto;top:auto;bottom:-60px}
.mfl-fcard h3{margin-top:18px;font-size:16px;font-weight:500;letter-spacing:-.02em}
.mfl-fcard>p{margin:8px auto 0;max-width:330px;font-size:12px;line-height:1.5;color:var(--mfl-muted)}

/* ---- widgets ---- */
.mfl-panel{width:min(calc(100% - 40px),300px);padding:12px;border-radius:7px;background:#fbfaf7;color:#1c1412;text-align:left;box-shadow:0 24px 50px -20px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.04);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.mfl-fcard:hover .mfl-panel{transform:scale(1.02)}
.mfl-panel-row{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.mfl-panel-k{font-size:10px;color:#6e655e}
.mfl-wallet-total{font-size:22px;letter-spacing:-.035em;margin-top:2px;font-variant-numeric:tabular-nums;animation:mfl-swap .45s cubic-bezier(.2,.8,.2,1)}
.mfl-wallet-g{font-size:9px;color:#3d8c56;margin-top:2px}
.mfl-wallet-h{margin-top:12px;font-size:10px;font-weight:500;align-items:center}
.mfl-link{font-size:10px;color:#1c1412;text-decoration:underline;text-underline-offset:2px}
.mfl-cur{display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:500}
.mfl-wallet-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
.mfl-wtile{display:flex;flex-direction:column;gap:3px;padding:8px;border-radius:5px;background:#f2efea;transition:background-color .2s,box-shadow .2s,transform .2s;animation:mfl-swap .4s cubic-bezier(.2,.8,.2,1)}
.mfl-wtile:hover{background:#ebe6df}
.mfl-wtile.is-sel{background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--mfl-brand) 55%,transparent),0 6px 14px -8px rgba(0,0,0,.3)}
.mfl-wtile b{font-size:12.5px;font-weight:500;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mfl-wtile em{font-style:normal;font-size:8.5px;color:#3d8c56}
.mfl-wtile em.is-off{color:#9b8f86}
.mfl-flag{border-radius:50%}
.mfl-spend-sum{margin-top:12px;align-items:flex-end}
.mfl-spend-sum b{font-size:20px;font-weight:400;letter-spacing:-.035em;font-variant-numeric:tabular-nums;display:inline-block;animation:mfl-swap .45s cubic-bezier(.2,.8,.2,1)}
.mfl-spend-sum p span{font-size:9px;color:#8a8079;white-space:nowrap}
.mfl-spend-legend{display:flex;gap:8px;font-size:8.5px;color:#6e655e;padding-bottom:4px}
.mfl-spend-legend span{display:inline-flex;align-items:center;gap:3px}
.mfl-spend-legend i{width:7px;height:7px;border-radius:2px}
.mfl-meter{height:3px;margin-top:8px;border-radius:3px;background:#ece8e2;overflow:hidden}
.mfl-meter i{display:block;height:100%;background:var(--mfl-brand);border-radius:3px;transition:width .6s cubic-bezier(.2,.8,.2,1)}
.mfl-heat{display:grid;gap:4px;margin-top:10px}
.mfl-heat-col{display:grid;gap:4px;justify-items:center}
.mfl-cell{width:100%;aspect-ratio:1;max-width:22px;border-radius:4px;transition:transform .2s,box-shadow .2s;animation:mfl-cell .5s cubic-bezier(.2,.8,.2,1) backwards}
.mfl-cell:hover,.mfl-cell.is-on{transform:scale(1.18);box-shadow:0 0 0 1.5px #fbfaf7,0 0 0 3px var(--mfl-brand)}
.mfl-root .lv0{background:#ebe8e3}
.mfl-root .lv1{background:#d3cec7}
.mfl-root .lv2{background:#a8a29b}
.mfl-root .lv3{background:#5e5752}
.mfl-root .lv4{background:#221d1b}
.mfl-heat-m{font-size:7.5px;color:#8a8079;margin-top:1px}
.mfl-heat-tip{margin-top:8px;min-height:14px;font-size:9.5px;color:#6e655e}
.mfl-heat-tip b{color:#1c1412;font-weight:500}

/* ---- cta + footer ---- */
.mfl-cta{display:flex;flex-direction:column;align-items:center;text-align:center;padding:130px 16px 110px}
.mfl-cta-mark{display:grid;place-items:center;width:58px;height:58px;border-radius:14px;background:var(--mfl-brand);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 20px 40px -18px rgba(0,0,0,.7)}
.mfl-cta-mark svg{animation:mfl-spin 14s linear infinite}
.mfl-cta .mfl-cta-row{margin-top:30px}
.mfl-foot{max-width:1440px;margin:0 auto;padding:56px 16px 22px;border-top:1px solid color-mix(in srgb,var(--mfl-cream) 12%,transparent)}
.mfl-foot-top{display:grid;grid-template-columns:2fr repeat(3,1fr);gap:28px}
.mfl-foot .mfl-logo{color:var(--mfl-cream)}
.mfl-foot .mfl-logo-mark{background:var(--mfl-brand)}
.mfl-foot-brand p{margin-top:14px;max-width:240px;font-size:12.5px;color:color-mix(in srgb,var(--mfl-cream) 55%,transparent)}
.mfl-foot-col p{font-size:12px;color:color-mix(in srgb,var(--mfl-cream) 50%,transparent);margin-bottom:12px}
.mfl-foot-col li+li{margin-top:8px}
.mfl-foot-col a,.mfl-foot-soc a{font-size:14px;color:var(--mfl-cream);background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .3s}
.mfl-foot-col a:hover,.mfl-foot-soc a:hover{background-size:100% 1px}
.mfl-wordmark{margin-top:56px;font-size:clamp(80px,19vw,300px);line-height:.8;letter-spacing:-.07em;font-weight:500;color:color-mix(in srgb,var(--mfl-cream) 8%,transparent);user-select:none;white-space:nowrap}
.mfl-wordmark span{color:color-mix(in srgb,var(--mfl-brand) 70%,transparent)}
.mfl-foot-bot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:20px;padding-top:16px;border-top:1px solid color-mix(in srgb,var(--mfl-cream) 10%,transparent);font-size:12px;color:color-mix(in srgb,var(--mfl-cream) 50%,transparent)}
.mfl-foot-soc{display:flex;gap:16px}
.mfl-foot-soc a{font-size:12px}

/* ---- dialog ---- */
.mfl-modal{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:16px;background:rgba(20,8,6,.55);backdrop-filter:blur(6px);animation:mfl-fade .25s ease}
.mfl-dialog{position:relative;width:min(100%,440px);max-height:calc(100svh - 32px);overflow:auto;padding:28px;border-radius:12px;background:var(--mfl-paper);color:var(--mfl-ink);box-shadow:0 40px 100px -30px rgba(0,0,0,.7);animation:mfl-pop .35s cubic-bezier(.2,.8,.2,1)}
.mfl-dialog h2{margin-top:16px;font-size:28px;line-height:1.05;letter-spacing:-.045em;font-weight:400}
.mfl-dialog-sub{margin-top:8px;font-size:13px;color:var(--mfl-muted)}
.mfl-dialog form{display:flex;flex-direction:column}
.mfl-dialog label{display:flex;flex-direction:column;gap:6px;margin-top:14px;font-size:12px;font-weight:500;flex:1}
.mfl-dialog input,.mfl-dialog select{height:42px;padding:0 12px;border-radius:5px;border:1px solid color-mix(in srgb,var(--mfl-ink) 14%,transparent);background:#fbfaf7;font-size:14px;font-weight:400;outline:none;transition:border-color .2s,box-shadow .2s;width:100%;box-sizing:border-box}
.mfl-dialog input:focus,.mfl-dialog select:focus{border-color:var(--mfl-brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--mfl-brand) 18%,transparent)}
.mfl-dialog input[aria-invalid="true"]{border-color:#c0392b}
.mfl-dialog-row{display:flex;gap:10px}
.mfl-err{min-height:18px;margin:10px 0 6px;font-size:12px;color:#b03a2e}
.mfl-x{position:absolute;right:14px;top:14px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;transition:background-color .2s}
.mfl-x:hover{background:rgba(0,0,0,.06)}
.mfl-done{display:flex;flex-direction:column;align-items:center;text-align:center;padding:12px 0 4px}
.mfl-done-mark{display:grid;place-items:center;width:64px;height:64px;border-radius:16px;background:var(--mfl-brand);color:#fff;animation:mfl-pop .5s cubic-bezier(.3,1.6,.4,1)}
.mfl-done-mark svg{animation:mfl-spin 6s linear infinite}
.mfl-done p{margin:10px 0 22px;font-size:14px;color:var(--mfl-muted);max-width:320px}

/* ---- reveal ---- */
.mfl-rise{transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}
.mfl-rise.mfl-pre{opacity:0;transform:translateY(24px)}

/* ---- keyframes ---- */
@keyframes mfl-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes mfl-pop{from{opacity:0;transform:scale(.94) translateY(-4px)}to{opacity:1;transform:none}}
@keyframes mfl-fade{from{opacity:0}to{opacity:1}}
@keyframes mfl-swap{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes mfl-run{from{stroke-dashoffset:1000}to{stroke-dashoffset:0}}
@keyframes mfl-bob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-10px) rotate(3deg)}}
@keyframes mfl-float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-12px) rotate(1.5deg)}}
@keyframes mfl-shadow{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.86);opacity:.7}}
@keyframes mfl-drop{from{opacity:0;transform:translateY(60px) scale(.9) rotate(-8deg)}to{opacity:1;transform:none}}
@keyframes mfl-led{0%{opacity:.35}25%{opacity:1;filter:brightness(1.6)}100%{opacity:1}}
@keyframes mfl-ring{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.4)}}
@keyframes mfl-ping{0%{box-shadow:0 0 0 0 rgba(123,211,137,.6)}80%,100%{box-shadow:0 0 0 7px rgba(123,211,137,0)}}
@keyframes mfl-cell{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
@keyframes mfl-spin{to{transform:rotate(360deg)}}
@keyframes mfl-flare{from{opacity:.75;transform:rotate(24deg) translateY(0)}to{opacity:1;transform:rotate(34deg) translateY(18px)}}
@keyframes mfl-satin-a{from{transform:translate(0,0) scale(1)}to{transform:translate(-30px,18px) scale(1.06)}}
@keyframes mfl-satin-b{from{transform:translate(0,0) scaleX(1)}to{transform:translate(12px,-10px) scaleX(1.15)}}

/* ---- small screens ---- */
@media (max-width:980px){
.mfl-hero-foot{grid-template-columns:repeat(2,minmax(0,1fr))}
.mfl-fcards{grid-template-columns:repeat(2,minmax(0,1fr))}
.mfl-foot-top{grid-template-columns:1fr 1fr}
.mfl-foot-brand{grid-column:1/-1}
}
@media (max-width:640px){
.mfl-root{padding:8px 8px 0}
.mfl-nav{padding:8px 8px 0}
.mfl-nav-r .mfl-btn--brand{display:none}
.mfl-hero-head{padding-top:92px}
.mfl-hero-foot,.mfl-fcards{grid-template-columns:1fr}
.mfl-stats{grid-template-columns:1fr;margin-top:70px}
.mfl-statnum+.mfl-statnum{border-left:0;border-top:1px solid color-mix(in srgb,var(--mfl-cream) 22%,transparent)}
.mfl-dialog-row{flex-direction:column;gap:0}
.mfl-fmedia{height:310px}
}

/* ---- reduced motion ---- */
@media (prefers-reduced-motion:reduce){
.mfl-root *,.mfl-root *::before,.mfl-root *::after{animation:none !important;transition:none !important}
.mfl-rise.mfl-pre{opacity:1;transform:none}
}
`
