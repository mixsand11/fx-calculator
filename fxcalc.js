(function() {
'use strict';

// =============================================
// PAIR METADATA
// =============================================
var PM = {
  // JPY pairs
  USDJPY:  { q:'JPY', pip:0.01,   u:100000, r:150    },
  EURJPY:  { q:'JPY', pip:0.01,   u:100000, r:163    },
  GBPJPY:  { q:'JPY', pip:0.01,   u:100000, r:190    },
  AUDJPY:  { q:'JPY', pip:0.01,   u:100000, r:97     },
  NZDJPY:  { q:'JPY', pip:0.01,   u:100000, r:89     },
  CADJPY:  { q:'JPY', pip:0.01,   u:100000, r:108    },
  CHFJPY:  { q:'JPY', pip:0.01,   u:100000, r:166    },
  SGDJPY:  { q:'JPY', pip:0.01,   u:100000, r:111    },
  HKDJPY:  { q:'JPY', pip:0.001,  u:100000, r:19     },
  MXNJPY:  { q:'JPY', pip:0.001,  u:100000, r:7.5    },
  ZARJPY:  { q:'JPY', pip:0.001,  u:100000, r:8      },
  NOKJPY:  { q:'JPY', pip:0.001,  u:100000, r:14     },
  SEKJPY:  { q:'JPY', pip:0.001,  u:100000, r:14     },
  TRYJPY:  { q:'JPY', pip:0.001,  u:100000, r:4.5    },
  CNHJPY:  { q:'JPY', pip:0.001,  u:100000, r:21     },
  // USD pairs
  EURUSD:  { q:'USD', pip:0.0001, u:100000, r:1.085  },
  GBPUSD:  { q:'USD', pip:0.0001, u:100000, r:1.268  },
  AUDUSD:  { q:'USD', pip:0.0001, u:100000, r:0.648  },
  NZDUSD:  { q:'USD', pip:0.0001, u:100000, r:0.593  },
  USDCAD:  { q:'USD', pip:0.0001, u:100000, r:1.418  },
  USDCHF:  { q:'USD', pip:0.0001, u:100000, r:0.898  },
  USDSGD:  { q:'USD', pip:0.0001, u:100000, r:1.351  },
  USDMXN:  { q:'USD', pip:0.0001, u:100000, r:20.0   },
  USDZAR:  { q:'USD', pip:0.0001, u:100000, r:18.8   },
  USDNOK:  { q:'USD', pip:0.0001, u:100000, r:10.7   },
  USDSEK:  { q:'USD', pip:0.0001, u:100000, r:10.6   },
  USDTRY:  { q:'USD', pip:0.0001, u:100000, r:34.0   },
  USDCNH:  { q:'USD', pip:0.0001, u:100000, r:7.25   },
  USDPLN:  { q:'USD', pip:0.0001, u:100000, r:4.05   },
  // Cross pairs
  EURGBP:  { q:'USD', pip:0.0001, u:100000, r:0.856  },
  EURAUD:  { q:'USD', pip:0.0001, u:100000, r:1.676  },
  EURNZD:  { q:'USD', pip:0.0001, u:100000, r:1.831  },
  EURCAD:  { q:'USD', pip:0.0001, u:100000, r:1.535  },
  EURCHF:  { q:'USD', pip:0.0001, u:100000, r:0.974  },
  EURNOK:  { q:'USD', pip:0.0001, u:100000, r:11.6   },
  GBPAUD:  { q:'USD', pip:0.0001, u:100000, r:1.957  },
  GBPNZD:  { q:'USD', pip:0.0001, u:100000, r:2.138  },
  GBPCAD:  { q:'USD', pip:0.0001, u:100000, r:1.794  },
  GBPCHF:  { q:'USD', pip:0.0001, u:100000, r:1.139  },
  AUDNZD:  { q:'USD', pip:0.0001, u:100000, r:1.093  },
  AUDCAD:  { q:'USD', pip:0.0001, u:100000, r:0.917  },
  AUDCHF:  { q:'USD', pip:0.0001, u:100000, r:0.582  },
  NZDCAD:  { q:'USD', pip:0.0001, u:100000, r:0.839  },
  CADCHF:  { q:'USD', pip:0.0001, u:100000, r:0.634  },
  // Precious metals
  XAUUSD:  { q:'USD', pip:0.01,   u:100,    r:2900   },
  XAGUSD:  { q:'USD', pip:0.001,  u:5000,   r:32     },
  // Crypto
  BTCUSD:  { q:'USD', pip:1,      u:1,      r:95000  },
  ETHUSD:  { q:'USD', pip:0.1,    u:1,      r:2700   },
  XRPUSD:  { q:'USD', pip:0.0001, u:1000,   r:2.5    },
  LTCUSD:  { q:'USD', pip:0.01,   u:1,      r:110    },
  BCHUSD:  { q:'USD', pip:0.01,   u:1,      r:480    },
  DOGEUSD: { q:'USD', pip:0.0001, u:10000,  r:0.35   },
  SOLUSD:  { q:'USD', pip:0.01,   u:1,      r:175    },
  BNBUSD:  { q:'USD', pip:0.01,   u:1,      r:620    },
  ADAUSD:  { q:'USD', pip:0.0001, u:1000,   r:0.85   },
  LINKUSD: { q:'USD', pip:0.001,  u:100,    r:18     },
};

function pname(pair) { return pair.slice(0,3)+'/'+pair.slice(3); }
function units(pair) { return PM[pair] ? PM[pair].u : 100000; }
function isJPY(pair) { return (PM[pair] && PM[pair].q === 'JPY'); }

function fxEl(id) { return document.getElementById(id); }
function setVal(id, v) { fxEl(id).value = v; }
function fmt(n, d) {
  d = d === undefined ? 0 : d;
  if (Math.abs(n) >= 1) return n.toLocaleString('ja-JP', {minimumFractionDigits:d, maximumFractionDigits:d});
  return n.toFixed(d+2);
}
function showErr(id, msg) {
  var el = fxEl(id); el.textContent = msg; el.classList.add('show');
  setTimeout(function(){ el.classList.remove('show'); }, 4000);
}
function hideRes(id) { fxEl(id).classList.remove('show'); }

function toggleGuide(btn) {
  var body = btn.nextElementSibling;
  var isOpen = body.classList.contains('show');
  body.classList.toggle('show', !isOpen);
  btn.classList.toggle('open', !isOpen);
}

// =============================================
// TABS
// =============================================
function showTab(name) {
  var panels = ['margin','pnl','pips','lev'];
  for (var i=0; i<panels.length; i++) {
    fxEl('panel-'+panels[i]).classList.remove('active');
    fxEl('tab-btn-'+panels[i]).classList.remove('active');
  }
  fxEl('panel-'+name).classList.add('active');
  fxEl('tab-btn-'+name).classList.add('active');
}

// =============================================
// PAIR CHANGE HANDLERS
// =============================================
function mgPairChange() {
  var pair = fxEl('mg-pair').value;
  var jpy = isJPY(pair);
  var meta = PM[pair] || PM['USDJPY'];
  fxEl('mg-rate-lbl').textContent = jpy ? (pname(pair)+' rate') : 'USD/JPY \u30ec\u30fc\u30c8\uff08\u5186\u63db\u7b97\u7528\uff09';
  fxEl('mg-rate').value = jpy ? meta.r : 150;
  fxEl('mg-rate-note').textContent = jpy ? 'JPY pair: input rate' : 'USD pair: conv via USD/JPY';
  hideRes('mg-res');
}

function plPairChange() {
  var pair = fxEl('pl-pair').value;
  var jpy = isJPY(pair);
  var meta = PM[pair] || PM['USDJPY'];
  var decs = meta.pip < 0.001 ? 4 : meta.pip < 0.1 ? 2 : 0;
  fxEl('pl-entry-lbl').textContent = pname(pair)+' \u30a8\u30f3\u30c8\u30ea\u30fc\u4fa1\u683c';
  fxEl('pl-exit-lbl').textContent  = pname(pair)+' \u6c7a\u6e08\u4fa1\u683c';
  fxEl('pl-entry').value = meta.r.toFixed(decs);
  fxEl('pl-exit').value  = (meta.r + meta.pip*10).toFixed(decs);
  fxEl('pl-usd-grp').style.display = jpy ? 'none' : '';
  hideRes('pl-res');
}

function ppPairChange() {
  var jpy = isJPY(fxEl('pp-pair').value);
  var grp = fxEl('pp-usd-grp');
  if (jpy) {
    grp.style.display = 'none';
  } else {
    grp.style.display = '';
    grp.style.opacity = '1';
    grp.style.pointerEvents = '';
  }
  hideRes('pp-res');
}

function lvModeChange() {
  var isMax = fxEl('lv-mode').value === 'max';
  fxEl('lv-lots-grp').style.display   = isMax ? 'none' : '';
  fxEl('lv-target-grp').style.display = isMax ? '' : 'none';
  hideRes('lv-res');
}

// =============================================
// CALCULATORS
// =============================================
function calcMargin() {
  var pair = fxEl('mg-pair').value;
  var lev  = parseFloat(fxEl('mg-lev').value);
  var lots = parseFloat(fxEl('mg-lots').value);
  var rate = parseFloat(fxEl('mg-rate').value);
  if (!lev  || lev  < 1) { showErr('mg-err','\u30ec\u30d0\u30ec\u30c3\u30b8\u30921\u500d\u4ee5\u4e0a\u3067\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  if (!lots || lots <= 0){ showErr('mg-err','\u30ed\u30c3\u30c8\u6570\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  if (!rate || rate <= 0){ showErr('mg-err','\u30ec\u30fc\u30c8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  var u = lots * (PM[pair] ? PM[pair].u : 100000);
  var jpy = isJPY(pair);
  var mJPY, mUSD;
  if (jpy) { mJPY = (u * rate) / lev; mUSD = mJPY / rate; }
  else     { mUSD = u / lev;           mJPY = mUSD * rate; }
  fxEl('mg-r1').textContent = '\u00a5'+fmt(mJPY,0);
  fxEl('mg-r2').textContent = '$'+fmt(mUSD,2);
  fxEl('mg-r3').textContent = fmt(u,0);
  var lvl = lev >= 999999 ? '\u7121\u5236\u9650' : lev.toLocaleString()+'\u500d';
  fxEl('mg-rnote').textContent = pname(pair)+' \uff0f '+lots+'Lot \uff0f \u30ec\u30d0\u30ec\u30c3\u30b8'+lvl+' \uff0f \u30ec\u30fc\u30c8'+rate;
  fxEl('mg-res').classList.add('show');
}

function calcPnL() {
  var pair  = fxEl('pl-pair').value;
  var dir   = fxEl('pl-dir').value;
  var entry = parseFloat(fxEl('pl-entry').value);
  var exit  = parseFloat(fxEl('pl-exit').value);
  var lots  = parseFloat(fxEl('pl-lots').value);
  var usdj  = parseFloat(fxEl('pl-usdjpy').value) || 150;
  if (!entry || !exit)    { showErr('pl-err','\u30a8\u30f3\u30c8\u30ea\u30fc\u4fa1\u683c\u30fb\u6c7a\u6e08\u4fa1\u683c\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  if (!lots  || lots <= 0){ showErr('pl-err','\u30ed\u30c3\u30c8\u6570\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  var meta = PM[pair] || PM['USDJPY'];
  var u    = lots * meta.u;
  var diff = dir === 'buy' ? (exit - entry) : (entry - exit);
  var pips = diff / meta.pip;
  var q    = diff * u;
  var pJPY, pUSD;
  if (isJPY(pair)) { pJPY = q; pUSD = pJPY / usdj; }
  else              { pUSD = q; pJPY = pUSD * usdj; }
  var pos = pJPY >= 0;
  var item = fxEl('pl-r-item');
  item.className = 'result-item '+(pos ? 'pos' : 'neg');
  fxEl('pl-r1').textContent = (pos?'+':'')+'\u00a5'+fmt(Math.round(pJPY),0);
  fxEl('pl-r2').textContent = (pos?'+':'')+'$'+fmt(pUSD,2);
  fxEl('pl-r3').textContent = (pips>=0?'+':'')+fmt(pips,1)+'pips';
  fxEl('pl-rnote').textContent = pname(pair)+' \uff0f '+(dir==='buy'?'\u8cb7\u3044':'\u58f2\u308a')+' \uff0f '+lots+'Lot \uff0f '+entry+' \u2192 '+exit;
  fxEl('pl-res').classList.add('show');
}

function calcPips() {
  var pair  = fxEl('pp-pair').value;
  var lots  = parseFloat(fxEl('pp-lots').value);
  var npips = parseFloat(fxEl('pp-pips').value);
  var usdj  = parseFloat(fxEl('pp-usdjpy').value) || 150;
  if (!lots  || lots  <= 0) { showErr('pp-err','\u30ed\u30c3\u30c8\u6570\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  if (!npips || npips <= 0) { showErr('pp-err','Pips\u6570\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  var meta = PM[pair] || PM['USDJPY'];
  var u    = lots * meta.u;
  var p1U, p1J;
  if (isJPY(pair)) { p1J = meta.pip * u; p1U = p1J / usdj; }
  else              { p1U = meta.pip * u; p1J = p1U * usdj; }
  fxEl('pp-r1').textContent = '\u00a5'+fmt(p1J,2);
  fxEl('pp-r2').textContent = '$'+fmt(p1U,2);
  fxEl('pp-r3-lbl').textContent = fmt(npips,1)+'Pips \u640d\u76ca\uff08JPY\uff09';
  fxEl('pp-r3').textContent = '\u00a5'+fmt(Math.round(p1J*npips),0);
  fxEl('pp-res').classList.add('show');
}

function calcLev() {
  var mode    = fxEl('lv-mode').value;
  var pair    = fxEl('lv-pair').value;
  var balance = parseFloat(fxEl('lv-balance').value);
  var rate    = parseFloat(fxEl('lv-rate').value);
  if (!balance || balance <= 0) { showErr('lv-err','\u53e3\u5ea7\u6b8b\u9ad8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  if (!rate    || rate    <= 0) { showErr('lv-err','\u30ec\u30fc\u30c8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
  var meta = PM[pair] || PM['USDJPY'];
  if (mode === 'calc') {
    var lots = parseFloat(fxEl('lv-lots').value);
    if (!lots || lots <= 0) { showErr('lv-err','\u30ed\u30c3\u30c8\u6570\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
    var u   = lots * meta.u;
    var not = u * rate;
    var lev = not / balance;
    var margin = not / lev; // = balance
    fxEl('lv-r1-lbl').textContent = '\u6709\u52b9\u30ec\u30d0\u30ec\u30c3\u30b8';
    fxEl('lv-r3-lbl').textContent = '\u5fc5\u8981\u8a3c\u62e0\u91d1\uff08\u5186\uff09';
    fxEl('lv-r1').textContent = fmt(lev,1)+'\u500d';
    fxEl('lv-r2').textContent = '\u00a5'+fmt(Math.round(not),0);
    fxEl('lv-r3').textContent = '\u00a5'+fmt(Math.round(margin),0);
    fxEl('lv-rnote').textContent = pname(pair)+' \uff0f '+lots+'Lot \uff0f \u30ec\u30fc\u30c8'+rate+'\u5186 \uff0f \u6b8b\u9ad8\u00a5'+fmt(Math.round(balance),0);
  } else {
    var tgt = parseFloat(fxEl('lv-target').value);
    if (!tgt || tgt < 1) { showErr('lv-err','\u30ec\u30d0\u30ec\u30c3\u30b8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044'); return; }
    var maxNot  = balance * tgt;
    var maxLots = maxNot / (rate * meta.u);
    var marg1   = (meta.u * rate) / tgt;
    // required margin = maxLots * meta.u * rate / tgt = balance (by definition)
    // but show per-lot margin clearly
    var lvl = tgt >= 999999 ? '\u7121\u5236\u9650' : tgt.toLocaleString()+'\u500d';
    fxEl('lv-r1-lbl').textContent = '\u6700\u5927\u53d6\u5f15\u30ed\u30c3\u30c8';
    fxEl('lv-r3-lbl').textContent = '1Lot\u8a3c\u62e0\u91d1\uff08\u5186\uff09';
    fxEl('lv-r1').textContent = fmt(maxLots,2)+'Lot';
    fxEl('lv-r2').textContent = '\u00a5'+fmt(Math.round(maxNot),0);
    fxEl('lv-r3').textContent = '\u00a5'+fmt(Math.round(marg1),0)+'/Lot';
    fxEl('lv-rnote').textContent = pname(pair)+' \uff0f '+lvl+' \uff0f \u6b8b\u9ad8\u00a5'+fmt(Math.round(balance),0)+' \uff0f 1Lot\u8a3c\u62e0\u91d1\u00a5'+fmt(Math.round(marg1),0)+' \u2192 \u6700\u5927'+fmt(maxLots,2)+'Lot\u53d6\u5f15\u53ef\u80fd';
  }
  fxEl('lv-res').classList.add('show');
}

// =============================================
// AUTO RATE FETCH
// =============================================
var cachedRates = null;
var lastFetch   = 0;

function doFetch(prefix) {
  var iconEl = fxEl(prefix+'-fi');
  var stEl   = fxEl(prefix+'-fst');
  var btn    = iconEl ? iconEl.parentNode : null;
  if (btn)    btn.disabled = true;
  if (iconEl) { iconEl.textContent = '\u21bb'; iconEl.classList.add('spin'); }
  if (stEl)   { stEl.textContent = '\u53d6\u5f97\u4e2d...'; stEl.className = 'rate-status'; }

  var now = Date.now();
  if (cachedRates && (now - lastFetch) < 60000) {
    applyRates(prefix, cachedRates, iconEl, stEl, btn);
    return;
  }

  fetch('https://open.er-api.com/v6/latest/USD')
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP '+r.status);
      return r.json();
    })
    .then(function(data) {
      if (data.result !== 'success') throw new Error('bad result');
      cachedRates = data.rates;
      lastFetch = Date.now();
      applyRates(prefix, cachedRates, iconEl, stEl, btn);
    })
    .catch(function(e) {
      console.warn('fetch error', e);
      if (stEl)   { stEl.textContent = '\u26a0 \u53d6\u5f97\u5931\u6557 \u2014 \u30c7\u30d5\u30a9\u30eb\u30c8\u5024\u3092\u4f7f\u7528\u4e2d'; stEl.className = 'rate-status err'; }
      if (btn)    btn.disabled = false;
      if (iconEl) { iconEl.textContent = '\u27f3'; iconEl.classList.remove('spin'); }
    });
}

function applyRates(prefix, rates, iconEl, stEl, btn) {
  var usdj = rates['JPY'];
  var comp = {
    // JPY pairs
    USDJPY: usdj,
    EURJPY: usdj / rates['EUR'],
    GBPJPY: usdj / rates['GBP'],
    AUDJPY: usdj / rates['AUD'],
    NZDJPY: usdj / rates['NZD'],
    CADJPY: usdj / rates['CAD'],
    CHFJPY: usdj / rates['CHF'],
    SGDJPY: usdj / rates['SGD'],
    HKDJPY: usdj / rates['HKD'],
    MXNJPY: usdj / rates['MXN'],
    ZARJPY: usdj / rates['ZAR'],
    NOKJPY: usdj / rates['NOK'],
    SEKJPY: usdj / rates['SEK'],
    TRYJPY: usdj / rates['TRY'],
    CNHJPY: usdj / rates['CNH'] || usdj / rates['CNY'],
    // USD pairs
    EURUSD: 1 / rates['EUR'],
    GBPUSD: 1 / rates['GBP'],
    AUDUSD: 1 / rates['AUD'],
    NZDUSD: 1 / rates['NZD'],
    USDCAD: rates['CAD'],
    USDCHF: rates['CHF'],
    USDSGD: rates['SGD'],
    USDMXN: rates['MXN'],
    USDZAR: rates['ZAR'],
    USDNOK: rates['NOK'],
    USDSEK: rates['SEK'],
    USDTRY: rates['TRY'],
    USDCNH: rates['CNH'] || rates['CNY'],
    USDPLN: rates['PLN'],
    // Cross pairs
    EURGBP: rates['GBP'] / rates['EUR'],
    EURAUD: rates['AUD'] / rates['EUR'],
    EURNZD: rates['NZD'] / rates['EUR'],
    EURCAD: rates['CAD'] / rates['EUR'],
    EURCHF: rates['CHF'] / rates['EUR'],
    EURNOK: rates['NOK'] / rates['EUR'],
    GBPAUD: rates['AUD'] / rates['GBP'],
    GBPNZD: rates['NZD'] / rates['GBP'],
    GBPCAD: rates['CAD'] / rates['GBP'],
    GBPCHF: rates['CHF'] / rates['GBP'],
    AUDNZD: rates['NZD'] / rates['AUD'],
    AUDCAD: rates['CAD'] / rates['AUD'],
    AUDCHF: rates['CHF'] / rates['AUD'],
    NZDCAD: rates['CAD'] / rates['NZD'],
    CADCHF: rates['CHF'] / rates['CAD'],
  };
  // Update PM defaults with live rates
  for (var p in comp) { if (PM[p] && comp[p]) PM[p].r = parseFloat(comp[p].toFixed(5)); }

  if (prefix === 'mg') {
    var pair = fxEl('mg-pair').value;
    var jpy  = isJPY(pair);
    fxEl('mg-rate').value = jpy ? (comp[pair]||PM[pair].r).toFixed(3) : usdj.toFixed(2);
  }
  if (prefix === 'pl') {
    fxEl('pl-usdjpy').value = usdj.toFixed(2);
    var p2 = fxEl('pl-pair').value;
    var m = PM[p2];
    var d = m ? (m.pip < 0.001 ? 4 : m.pip < 0.1 ? 2 : 0) : 2;
    if (comp[p2]) {
      fxEl('pl-entry').value = comp[p2].toFixed(d);
      fxEl('pl-exit').value  = (comp[p2] + (m ? m.pip*10 : 0.01*10)).toFixed(d);
    }
  }
  if (prefix === 'pp') { fxEl('pp-usdjpy').value = usdj.toFixed(2); }
  if (prefix === 'lv') {
    var pair3 = fxEl('lv-pair').value;
    fxEl('lv-rate').value = isJPY(pair3) ? (comp[pair3]||PM[pair3].r).toFixed(3) : usdj.toFixed(2);
  }

  var t = new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  if (stEl)   { stEl.textContent = '\u2713 \u53d6\u5f97\u6210\u529f '+t+'  USD/JPY='+usdj.toFixed(2); stEl.className = 'rate-status ok'; }
  if (btn)    btn.disabled = false;
  if (iconEl) { iconEl.textContent = '\u27f3'; iconEl.classList.remove('spin'); }
}

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', function() {
  mgPairChange();
  plPairChange();
  // init pips: USD/JPY starts as JPY pair  hide rate group
  var ppGrp = fxEl('pp-usd-grp');
  if (ppGrp) ppGrp.style.display = 'none';
  lvModeChange();
});


// Expose public functions to window for HTML inline handlers
window.showTab = showTab;
window.toggleGuide = toggleGuide;
window.setVal = setVal;
window.mgPairChange = mgPairChange;
window.plPairChange = plPairChange;
window.ppPairChange = ppPairChange;
window.lvModeChange = lvModeChange;
window.calcMargin = calcMargin;
window.calcPnL = calcPnL;
window.calcPips = calcPips;
window.calcLev = calcLev;
window.doFetch = doFetch;

})();