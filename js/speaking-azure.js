/* Luyện phát âm với Azure (trang Speaking) — chuyển NGUYÊN VĂN từ aptis_speaking_all.html (commit c745ae5, dòng 905–1430).
   Dùng các biến toàn cục do js/view-speaking.js cung cấp: DATA, DATALAB, current, plainText, renderAll, stopAll, makeUtterance, synth.
   Hộp thoại nằm trong trang (#azOv); kiểu ở css/speaking-azure.css. Khoá Azure chỉ lưu trong trình duyệt (localStorage 'aptis_azure'). */
/* ===== 🎯 LUYỆN PHÁT ÂM VỚI AZURE SPEECH (Pronunciation Assessment) =====
   Mở bằng nút 🎯 trên từng câu, hoặc nút "🎯 Luyện phát âm" của câu hỏi.
   - Mỗi lần 1 câu. ◀ ▶ (hoặc phím ← →) để đổi câu; không bao giờ tự chuyển câu.
   - Sau câu cuối của mỗi câu hỏi có mục "cả câu trả lời" (nút 📜): thu liên tục đến khi bấm ⏹ Dừng & chấm,
     ghép điểm các đoạn và tự so khớp với bài mẫu để tìm từ thiếu/thừa (Azure chỉ chấm miscue ở chế độ 1 lượt).
   - Nghe mẫu: Azure TTS giọng en-GB, tốc độ 0.7–1.0×. Chưa có key thì dùng giọng của trình duyệt.
   - Thu & chấm: Pronunciation Assessment chấm theo từng âm (Phoneme), bật miscue (từ thiếu/thừa) và prosody (ngữ điệu, chỉ có ở en-US).
   - Key/region: localStorage 'aptis_azure'. Chỉ ở trình duyệt này, không nằm trong file, không đồng bộ lên máy chủ.
   - Lịch sử từng câu: localStorage 'aptis_pron_hist', tối đa 30 lần mỗi câu.
   Khối này chạy TRƯỚC script chính; nó chỉ dùng DATA/DATALAB/current/plainText/renderAll/stopAll/makeUtterance/synth lúc người dùng bấm. */
var AZ_SDK_URL='https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.53.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js';
var AZ_SET_KEY='aptis_azure', AZ_HIST_KEY='aptis_pron_hist', AZ_HIST_MAX=30;
var AZ={list:[],i:0,open:false,busy:false,token:0,rec:null,mr:null,stream:null,mineURL:null,audio:null,viewing:null,long:null};
var _azSdkP=null, _azTts={}, _azHistC=null;
var AZ_LBL=[['Chính xác','Accuracy'],['Trôi chảy','Fluency'],['Đầy đủ','Completeness'],['Ngữ điệu','Prosody'],['Tổng','PronScore']];
var AZ_ERR={Mispronunciation:'phát âm sai',Omission:'bỏ sót — chưa đọc từ này',Insertion:'đọc thừa — câu mẫu không có từ này',UnexpectedBreak:'ngắt nghỉ sai chỗ',MissingBreak:'thiếu ngắt nghỉ',Monotone:'giọng đều đều'};

function azEl(id){ return document.getElementById(id); }
function azEsc(t){ return String(t==null?'':t).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function azSettings(){ var s={}; try{ s=JSON.parse(localStorage.getItem(AZ_SET_KEY)||'{}')||{}; }catch(e){}
  return Object.assign({key:'',region:'',locale:'en-US',voice:'en-GB-SoniaNeural',rate:0.9},s); }
function azSaveSettings(s){ try{ localStorage.setItem(AZ_SET_KEY,JSON.stringify(s)); }catch(e){} }
function azReady(){ var s=azSettings(); return !!(s.key&&s.region); }
function azKey(text){ return String(text).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'\s]/g,' ').replace(/\s+/g,' ').trim(); }
function azHist(){ if(!_azHistC){ try{ _azHistC=JSON.parse(localStorage.getItem(AZ_HIST_KEY)||'{}')||{}; }catch(e){ _azHistC={}; } } return _azHistC; }
function azHistSave(){ try{ localStorage.setItem(AZ_HIST_KEY,JSON.stringify(_azHistC||{})); }catch(e){} }
function azCls(v){ return (v==null||isNaN(v))?'na':v>=80?'good':v>=60?'mid':'low'; }
function azR(v){ return (v==null||isNaN(v))?'—':String(Math.round(v)); }
function azRateTxt(r){ return (+r).toFixed(2).replace(/0$/,'')+'×'; }
function azTime(t){ var d=new Date(t), p=function(n){ return String(n).padStart(2,'0'); };
  return p(d.getDate())+'/'+p(d.getMonth()+1)+' '+p(d.getHours())+':'+p(d.getMinutes()); }

// ---- nút 🎯 trên từng câu (renderCard gọi) + điểm tốt nhất của câu ----
function azBtn(text, si){
  var b=document.createElement('button');
  b.className='s-rec s-az'; b.dataset.azk=azKey(text);
  b.title='Luyện phát âm câu này với Azure: chấm từng âm, từ thiếu/thừa, ngữ điệu';
  azPaintBadge(b);
  b.onclick=function(e){ e.stopPropagation(); azOpen(si); };
  return b;
}
function azPaintBadge(b){
  var h=azHist()[b.dataset.azk];
  if(h&&h.length){ var best=Math.max.apply(null,h.map(function(x){ return +x.s[4]||0; }));
    b.innerHTML='🎯<small class="az-bdg '+azCls(best)+'">'+Math.round(best)+'</small>'; b.title='Điểm phát âm tốt nhất câu này: '+Math.round(best)+'/100 ('+h.length+' lần). Bấm để luyện tiếp.'; }
  else b.textContent='🎯';
}
function azRefreshBadges(){ document.querySelectorAll('.s-az').forEach(azPaintBadge); }

// ---- tải SDK khi cần (không làm chậm trang) ----
function azSdk(){
  if(window.SpeechSDK) return Promise.resolve(window.SpeechSDK);
  if(!_azSdkP) _azSdkP=new Promise(function(res,rej){
    var s=document.createElement('script'); s.src=AZ_SDK_URL; s.async=true;
    s.onload=function(){ window.SpeechSDK?res(window.SpeechSDK):rej(new Error('Azure Speech SDK tải xong nhưng không dùng được.')); };
    s.onerror=function(){ _azSdkP=null; s.remove(); rej(new Error('Không tải được Azure Speech SDK — kiểm tra mạng rồi thử lại.')); };
    document.head.appendChild(s);
  });
  return _azSdkP;
}
function azErrMsg(d){
  d=String(d||'');
  if(/1006|401|403|auth|unauthori|subscription|invalid.*key|forbidden/i.test(d))
    return '🔑 Azure từ chối: key hoặc region chưa đúng, hoặc đã hết hạn mức miễn phí tháng này. Mở ⚙️ Cài đặt Azure để kiểm tra. <span class="az-mut">('+azEsc(d.slice(0,140))+')</span>';
  if(/1007|quota|429|throttl|too many/i.test(d)) return '⏳ Azure đang giới hạn lượt dùng (gói F0) — đợi vài giây rồi thử lại.';
  if(/microphone|getUserMedia|NotAllowed|Permission|NotFound/i.test(d)) return '🎙 Không mở được micro — cho phép quyền micro cho trang này (biểu tượng 🔒 trên thanh địa chỉ).';
  return '⚠️ Lỗi Azure: '+azEsc(d.slice(0,220)||'không rõ nguyên nhân');
}
function azStatus(html, kind){ var el=azEl('azStatus'); if(!el) return; el.className='az-status'+(kind?' '+kind:''); el.innerHTML=html||''; }
function azSetMsg(html, kind){ var el=azEl('azSetMsg'); el.className=kind||''; el.innerHTML=html||''; }

// ---- mở / đóng / chuyển câu ----
// ---- tách câu thành cụm: cắt sau dấu phẩy; cụm dưới AZ_CHUNK_MIN_WORDS từ thì gộp vào cụm sau ----
var AZ_CHUNK_KEY='aptis_az_chunk', AZ_CHUNK_MIN_WORDS=3;
AZ.chunk=localStorage.getItem(AZ_CHUNK_KEY)==='1';
function azWordCount(t){ return String(t).trim().split(/\s+/).filter(Boolean).length; }
function azSegsText(segs){ return segs.map(function(x){ return x[0]; }).join(''); }
function azChunks(sent){
  var raw=[[]];
  sent.forEach(function(seg){ String(seg[0]).split(/(?<=,)/).forEach(function(p){
    if(!p) return; raw[raw.length-1].push([p,seg[1]]); if(/,\s*$/.test(p)) raw.push([]); }); });
  var out=[];
  raw.forEach(function(c){ if(!c.length) return;
    var last=out[out.length-1];
    if(last&&azWordCount(azSegsText(last))<AZ_CHUNK_MIN_WORDS) out[out.length-1]=last.concat(c); else out.push(c); });
  if(out.length>1&&azWordCount(azSegsText(out[out.length-1]))<AZ_CHUNK_MIN_WORDS){ var tail=out.pop(); out[out.length-1]=out[out.length-1].concat(tail); }
  return out.map(function(c){ return c.map(function(x,j){ return j===0?[String(x[0]).replace(/^\s+/,''),x[1]]:x; }); });
}
function azBuildList(){
  var L=[]; (DATA||[]).forEach(function(q,qi){ if(!q||q.isVocab||!q.sentences) return;
    q.sentences.forEach(function(s,si){
      var cs=AZ.chunk?azChunks(s):[];
      if(cs.length<2){ L.push({qi:qi,si:si,q:q}); return; }
      var w0=0;
      cs.forEach(function(c,ci){ var n=azWordCount(azSegsText(c)); L.push({qi:qi,si:si,q:q,ci:ci,nc:cs.length,segs:c,w0:w0,w1:w0+n}); w0+=n; });
    });
    if(q.sentences.length>1) L.push({qi:qi,si:-1,q:q,all:true}); });
  return L;
}
function azItem(){ return AZ.list[AZ.i]; }
function azText(it){ return it.all?it.q.sentences.map(plainText).join(' '):plainText(it.segs||it.q.sentences[it.si]); }
// IPA của một cụm: cắt theo vị trí từ nếu số từ IPA khớp số từ của câu, không thì trả về null
function azChunkIpa(it){
  var ipa=it.q.ipa&&it.q.ipa[it.si]; if(!ipa) return null;
  var iw=ipa.replace(/^\s*\/|\/\s*$/g,'').trim().split(/\s+/);
  if(iw.length!==azWordCount(azSegsText(it.q.sentences[it.si]))) return null;
  return '/'+iw.slice(it.w0,it.w1).join(' ')+'/';
}
function azShowChunk(){ var b=azEl('azChunk'); b.classList.toggle('on',AZ.chunk); b.textContent=AZ.chunk?'✂️ Tách cụm: bật':'✂️ Tách cụm: tắt'; }
function azToggleChunk(){
  var it=azItem(); AZ.chunk=!AZ.chunk;
  try{ localStorage.setItem(AZ_CHUNK_KEY,AZ.chunk?'1':'0'); }catch(e){}
  AZ.list=azBuildList();
  var k=it?AZ.list.findIndex(function(x){ return x.qi===it.qi&&(it.all?!!x.all:x.si===it.si); }):0;
  azCancel(); azStopAudio(); AZ.i=k<0?0:k; azRender();
}
function azSegs(sent){ return sent.map(function(seg){ var t=azEsc(seg[0]);
  return seg[1]===1?'<span class="hl">'+t+'</span>':seg[1]===2?'<span class="vhl">'+t+'</span>':t; }).join(''); }
// nút 📜: từ 1 câu sang "cả câu trả lời" của cùng câu hỏi, và ngược lại (về câu 1)
function azToggleWhole(){
  var it=azItem(); if(!it) return;
  var k=AZ.list.findIndex(function(x){ return x.qi===it.qi&&(it.all?x.si===0:x.all); });
  if(k<0) return; azCancel(); azStopAudio(); AZ.i=k; azRender();
}
function azOpen(si){
  if(typeof stopAll==='function') stopAll();
  AZ.list=azBuildList(); if(!AZ.list.length) return;
  var k=AZ.list.findIndex(function(x){ return x.qi===current&&x.si===(si||0); });
  AZ.i=k<0?0:k; AZ.open=true;
  azEl('azOv').hidden=false; document.body.classList.add('az-lock');
  azFillSettings(); azRender();
}
function azClose(){
  azCancel(); azStopAudio();
  AZ.open=false; azEl('azOv').hidden=true; document.body.classList.remove('az-lock');
  var it=azItem();
  if(it&&it.qi!==current&&DATA[it.qi]===it.q){ current=it.qi; renderAll(); } else azRefreshBadges();
}
function azGo(d){ var n=AZ.i+d; if(n<0||n>=AZ.list.length) return; azCancel(); azStopAudio(); AZ.i=n; azRender(); }
function azRender(){
  var it=azItem(), q=it.q;
  var lab=(typeof DATALAB!=='undefined'&&DATALAB[it.qi])||q.badge;
  azEl('azWhere').textContent=lab+(it.all?' · cả câu trả lời ('+q.sentences.length+' câu)':' · câu '+(it.si+1)+'/'+q.sentences.length+(it.segs?' · cụm '+(it.ci+1)+'/'+it.nc:''));
  azEl('azTitle').textContent=q.q||'';
  var cIpa=it.segs?azChunkIpa(it):null;
  azEl('azSent').innerHTML=it.segs
    ? '<div class="s-text az-text">'+azSegs(it.segs)+'</div>'
      +(cIpa?'<div class="az-ipa">'+azEsc(cIpa)+'</div>':'')
      +'<div class="az-ctx">Cả câu: '+azEsc(plainText(q.sentences[it.si]))
      +(q.vi_each&&q.vi_each[it.si]?'<br>🇻🇳 '+azEsc(q.vi_each[it.si]):'')+'</div>'
    : it.all
    ? '<div class="az-all">'+q.sentences.map(function(s){ return '<p class="s-text az-text">'+azSegs(s)+'</p>'; }).join('')+'</div>'
    : '<div class="s-text az-text">'+azSegs(q.sentences[it.si])+'</div>'
      +(q.ipa&&q.ipa[it.si]?'<div class="az-ipa">'+azEsc(q.ipa[it.si])+'</div>':'')
      +(q.vi_each&&q.vi_each[it.si]?'<div class="az-vi">🇻🇳 '+azEsc(q.vi_each[it.si])+'</div>':'');
  azEl('azPos').textContent=(AZ.i+1)+' / '+AZ.list.length;
  azShowChunk();
  var wb=azEl('azWhole'); wb.hidden=q.sentences.length<2; wb.textContent=it.all?'✏️ Từng câu':'📜 Cả câu trả lời';
  azRecUI(false);
  azEl('azPrev').disabled=AZ.i===0; azEl('azNext').disabled=AZ.i>=AZ.list.length-1;
  AZ.token++;   // bản ghi giọng của câu cũ (nếu còn đang lưu) không gắn sang câu mới
  if(AZ.mineURL){ URL.revokeObjectURL(AZ.mineURL); AZ.mineURL=null; }
  azEl('azMine').disabled=true;
  AZ.viewing=null; azEl('azRes').innerHTML=''; azStatus('');
  var arr=azHist()[azKey(azText(it))];
  if(arr&&arr.length) azShowAttempt(azFromHist(arr[arr.length-1]),true);
  azRenderHist();
}

// ---- cài đặt ----
function azFillSettings(){
  var s=azSettings();
  azEl('azKey').value=s.key; azEl('azRegion').value=s.region; azEl('azLocale').value=s.locale; azEl('azVoice').value=s.voice;
  azEl('azRate').value=s.rate; azEl('azRateVal').textContent=azRateTxt(s.rate);
  azEl('azSet').open=!azReady();
  azEl('azSetState').textContent=azReady()?'· ✓ đã có key · '+s.region+' · chấm '+s.locale:'· chưa có key';
}
function azReadForm(){
  var s=azSettings();
  s.key=azEl('azKey').value.trim();
  s.region=azEl('azRegion').value.trim().toLowerCase().replace(/\s+/g,'');
  s.locale=azEl('azLocale').value; s.voice=azEl('azVoice').value;
  return s;
}
function azSaveField(name, val){ var s=azSettings(); s[name]=val; azSaveSettings(s); }

// ---- nghe mẫu (Azure TTS en-GB, lưu tạm theo giọng|tốc độ|câu) ----
// Mỗi lần dừng thì tăng loopTok, nên vòng lặp cũ (đang chờ nghỉ giữa hai lượt) tự bỏ.
var AZ_LOOP_KEY='aptis_az_loop', AZ_GAP_KEY='aptis_az_gap', AZ_GAP_DEFAULT='2', AZ_GAP_EXTRA_MS=2000;
// Khoảng nghỉ: số giây cố định, hoặc 'len' = thời gian giọng mẫu vừa đọc + 2 giây (để nhại lại cả đoạn).
function azGapMs(readMs){ var v=localStorage.getItem(AZ_GAP_KEY)||AZ_GAP_DEFAULT;
  if(v==='len') return Math.round(readMs||0)+AZ_GAP_EXTRA_MS;
  var sec=parseFloat(v); return isFinite(sec)&&sec>0 ? sec*1000 : 2000; }
AZ.loop=localStorage.getItem(AZ_LOOP_KEY)==='1'; AZ.loopTok=0; AZ.loopTimer=null;
function azStopAudio(){
  AZ.loopTok++; clearTimeout(AZ.loopTimer);
  if(AZ.audio){ try{ AZ.audio.pause(); }catch(e){} }
  try{ window.speechSynthesis.cancel(); }catch(e){}
}
function azPlayURL(url){ azStopAudio(); AZ.audio=new Audio(url); AZ.audio.play().catch(function(){}); }
function azLoopAlive(tok){ return AZ.loop&&tok===AZ.loopTok; }
function azPlayModel(url, canLoop){
  azPlayURL(url);
  var a=AZ.audio, tok=canLoop?AZ.loopTok:-1, t0=Date.now();
  a.onplaying=function(){ t0=Date.now(); };
  a.onended=function(){
    if(!azLoopAlive(tok)) return;
    var readMs=isFinite(a.duration)&&a.duration>0 ? a.duration*1000 : Date.now()-t0;   // blob MP3 có thể báo duration = Infinity
    AZ.loopTimer=setTimeout(function(){ if(azLoopAlive(tok)){ a.currentTime=0; a.play().catch(function(){}); } },azGapMs(readMs));
  };
}
function azSayBrowser(text, tok){
  var u=makeUtterance(text), t0=Date.now(); u.rate=+azSettings().rate||0.9;
  u.onstart=function(){ t0=Date.now(); };
  u.onend=function(){
    if(!azLoopAlive(tok)) return;
    AZ.loopTimer=setTimeout(function(){ if(azLoopAlive(tok)) azSayBrowser(text,tok); },azGapMs(Date.now()-t0));
  };
  synth.speak(u);
}
function azShowLoop(){ var b=azEl('azLoop'); b.classList.toggle('on',AZ.loop); b.textContent=AZ.loop?'🔁 Lặp: bật':'🔁 Lặp: tắt'; }
function azToggleLoop(){
  AZ.loop=!AZ.loop;
  try{ localStorage.setItem(AZ_LOOP_KEY,AZ.loop?'1':'0'); }catch(e){}
  if(!AZ.loop) azStopAudio();
  azShowLoop();
}
function azTtsURL(text){
  var s=azSettings(), rate=+s.rate||0.9, k=s.voice+'|'+rate+'|'+text;
  if(_azTts[k]) return _azTts[k];
  var p=azSdk().then(function(sdk){ return new Promise(function(res,rej){
    var cfg=sdk.SpeechConfig.fromSubscription(s.key,s.region);
    cfg.speechSynthesisOutputFormat=sdk.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;
    var syn=new sdk.SpeechSynthesizer(cfg,null);   // null = không tự phát, lấy dữ liệu MP3 về
    var pct=Math.round((rate-1)*100);
    var ssml='<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB"><voice name="'+azEsc(s.voice)+'">'
      +'<prosody rate="'+(pct<0?pct:'+'+pct)+'%">'+azEsc(text)+'</prosody></voice></speak>';
    syn.speakSsmlAsync(ssml,function(r){ try{ syn.close(); }catch(e){}
      if(r.reason===sdk.ResultReason.SynthesizingAudioCompleted&&r.audioData&&r.audioData.byteLength)
        res(URL.createObjectURL(new Blob([r.audioData],{type:'audio/mpeg'})));
      else rej(new Error(r.errorDetails||'Azure không trả về âm thanh.'));
    },function(err){ try{ syn.close(); }catch(e){} rej(new Error(String(err))); });
  }); });
  _azTts[k]=p; p.catch(function(){ delete _azTts[k]; });
  return p;
}
function azSpeak(text, canLoop){
  if(!azReady()){
    try{ azStopAudio(); azSayBrowser(text,canLoop?AZ.loopTok:-1); }catch(e){}
    azStatus('🔈 Đang dùng giọng của trình duyệt. Nhập key Azure trong ⚙️ Cài đặt để nghe giọng Anh (en-GB) chuẩn.','warn');
    return;
  }
  azStatus('⏳ Đang tải giọng mẫu…');
  azTtsURL(text).then(function(url){ azPlayModel(url,canLoop); azStatus(''); })
    .catch(function(e){ azStatus(azErrMsg(e.message),'err'); });
}

// ---- thu & chấm (Pronunciation Assessment, 1 lượt — miscue chỉ chạy ở chế độ 1 lượt) ----
function azRecUI(on){ var b=azEl('azRecBtn'), it=azItem(), all=!!(it&&it.all); b.classList.toggle('recording',on);
  b.textContent=on?(all?'⏹ Dừng & chấm':'⏹ Huỷ lần thu'):(all?'🎙 Thu cả bài & chấm':'🎙 Thu & chấm'); }
function azStopMine(){
  try{ if(AZ.mr&&AZ.mr.state!=='inactive') AZ.mr.stop(); }catch(e){}
  try{ if(AZ.stream) AZ.stream.getTracks().forEach(function(t){ t.stop(); }); }catch(e){}
  AZ.mr=null; AZ.stream=null;
}
function azEnd(){ var r=AZ.rec; AZ.rec=null; if(r){ try{ r.close(); }catch(e){} }
  if(AZ.long){ clearInterval(AZ.long.timer); AZ.long=null; }
  azStopMine(); AZ.busy=false; azRecUI(false); }
function azCancel(){ if(!AZ.busy) return; AZ.token++; azEnd(); }
async function azRecord(){
  if(AZ.busy&&AZ.long){ azLongStop(); return; }
  if(AZ.busy){ azCancel(); azStatus('Đã huỷ lần thu này.'); return; }
  if(!azReady()){ azEl('azSet').open=true; azStatus('Cần nhập key và region của Azure trước — xem hướng dẫn trong ⚙️ Cài đặt Azure.','err'); return; }
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){ azStatus('Trình duyệt này không hỗ trợ micro — hãy dùng Chrome hoặc Edge.','err'); return; }
  azStopAudio(); if(typeof stopAll==='function') stopAll();
  var it=azItem(), ref=azText(it), s=azSettings(), loc=s.locale||'en-US', long=!!it.all;
  var token=++AZ.token; AZ.busy=true; azRecUI(true); azStatus('⏳ Đang chuẩn bị micro…');
  var sdk;
  try{ sdk=await azSdk(); }catch(e){ if(token===AZ.token) azEnd(); azStatus(azEsc(e.message),'err'); return; }
  if(token!==AZ.token) return;
  // ghi song song bằng MediaRecorder để nghe lại giọng mình
  try{
    var stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(token!==AZ.token){ stream.getTracks().forEach(function(t){ t.stop(); }); return; }
    var chunks=[], mr=new MediaRecorder(stream);
    mr.ondataavailable=function(e){ if(e.data&&e.data.size) chunks.push(e.data); };
    mr.onstop=function(){ if(token!==AZ.token||!chunks.length) return;
      if(AZ.mineURL) URL.revokeObjectURL(AZ.mineURL);
      AZ.mineURL=URL.createObjectURL(new Blob(chunks,{type:chunks[0].type||'audio/webm'})); azEl('azMine').disabled=false; };
    mr.start(); AZ.stream=stream; AZ.mr=mr;
  }catch(e){
    if(e&&(e.name==='NotAllowedError'||e.name==='SecurityError'||e.name==='NotFoundError')){ if(token===AZ.token) azEnd(); azStatus(azErrMsg(e.name),'err'); return; }
  }
  var rec;
  try{
    var cfg=sdk.SpeechConfig.fromSubscription(s.key,s.region);
    cfg.speechRecognitionLanguage=loc;
    cfg.setProperty(sdk.PropertyId.Speech_SegmentationSilenceTimeoutMs,'1500');   // cho phép ngập ngừng ~1,5 giây giữa câu
    // cả bài: tắt miscue của Azure (chỉ đúng ở chế độ 1 lượt), tự so khớp từ thiếu/thừa sau khi ghép các đoạn
    var pa=new sdk.PronunciationAssessmentConfig(ref,sdk.PronunciationAssessmentGradingSystem.HundredMark,sdk.PronunciationAssessmentGranularity.Phoneme,!long);
    if(loc==='en-US'){ pa.phonemeAlphabet='IPA'; pa.nbestPhonemeCount=5; pa.enableProsodyAssessment=true; }   // IPA + ngữ điệu: Azure chỉ hỗ trợ en-US
    rec=new sdk.SpeechRecognizer(cfg,sdk.AudioConfig.fromDefaultMicrophoneInput());
    pa.applyTo(rec);
  }catch(e){ azEnd(); azStatus(azErrMsg(e.message||e),'err'); return; }
  AZ.rec=rec;
  if(long){ azLongRun(sdk,rec,ref,token); return; }
  rec.recognizing=function(r,e){ if(token===AZ.token) azStatus('🎙 Đang nghe: <i>'+azEsc(e.result.text)+'</i>','rec'); };
  azStatus('🎙 Đọc câu ngay bây giờ… nói xong im lặng khoảng 1–2 giây là máy tự chấm.','rec');
  rec.recognizeOnceAsync(function(result){ if(token===AZ.token) azFinish(sdk,result,ref); },
    function(err){ if(token!==AZ.token) return; azEnd(); azStatus(azErrMsg(err),'err'); });
}
function azFinish(sdk, result, ref){
  azEnd();
  if(result.reason===sdk.ResultReason.RecognizedSpeech){
    var j={}; try{ j=JSON.parse(result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult)||'{}'); }catch(e){}
    var at=azParse(j,result.text);
    if(!at){ azStatus('Không đọc được kết quả chấm — thử lại.','err'); return; }
    at.t=Date.now(); azHistAdd(ref,at);
    azShowAttempt(at,false); azRenderHist(); azStatus('');
  } else if(result.reason===sdk.ResultReason.NoMatch){
    azStatus('Máy không nghe rõ — đọc to, rõ và gần micro hơn rồi thử lại.','err');
  } else if(result.reason===sdk.ResultReason.Canceled){
    var d=''; try{ var cd=sdk.CancellationDetails.fromResult(result); d=(cd.errorDetails||'')+' '+(cd.ErrorCode!=null?cd.ErrorCode:''); }catch(e){}
    azStatus(azErrMsg(d),'err');
  } else azStatus('Không chấm được lần này — thử lại.','err');
}
function azParse(j, text){
  var nb=(j&&j.NBest&&j.NBest[0])||null; if(!nb) return null;
  var pa=nb.PronunciationAssessment||nb;
  var num=function(v){ return (v==null||isNaN(+v))?null:+v; };
  var words=(nb.Words||[]).map(function(w){
    var wp=w.PronunciationAssessment||w, pr=(wp.Feedback&&wp.Feedback.Prosody)||{}, br=pr.Break||{}, bt=br.ErrorTypes||[];
    var ub=bt.indexOf('UnexpectedBreak')>=0||((br.UnexpectedBreak&&br.UnexpectedBreak.Confidence)||0)>0.75||wp.ErrorType==='UnexpectedBreak';
    var mb=bt.indexOf('MissingBreak')>=0||((br.MissingBreak&&br.MissingBreak.Confidence)||0)>0.75||wp.ErrorType==='MissingBreak';
    var it=(pr.Intonation&&pr.Intonation.ErrorTypes)||[];
    return {w:w.Word||'', a:num(wp.AccuracyScore), e:wp.ErrorType||'None', ub:ub, mb:mb,
      mono:it.indexOf('Monotone')>=0||wp.ErrorType==='Monotone',
      ph:(w.Phonemes||[]).map(function(p){ var pp=p.PronunciationAssessment||p, top=(pp.NBestPhonemes||[])[0];
        return {p:p.Phoneme||'', a:num(pp.AccuracyScore), alt:(top&&top.Phoneme&&p.Phoneme&&top.Phoneme!==p.Phoneme)?top.Phoneme:''}; })};
  });
  return {s:[num(pa.AccuracyScore),num(pa.FluencyScore),num(pa.CompletenessScore),num(pa.ProsodyScore),num(pa.PronScore)],
    h:j.DisplayText||text||'', w:words};
}

// ---- cả câu trả lời: thu liên tục, ghép các đoạn Azure trả về ----
var AZ_LONG_MAX_MS=240000;   // tự dừng sau 4 phút
function azClock(sec){ return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'); }
function azLongRun(sdk, rec, ref, token){
  var L=AZ.long={segs:[],texts:[],live:'',t0:Date.now(),timer:null,stopping:false,done:false,ref:ref,token:token};
  var tick=function(){ if(token!==AZ.token||L.stopping) return;
    if(Date.now()-L.t0>AZ_LONG_MAX_MS){ azLongStop(); return; }
    azStatus('🎙 Đang thu cả bài · <b>'+azClock(Math.round((Date.now()-L.t0)/1000))+'</b> — đọc hết rồi bấm <b>⏹ Dừng &amp; chấm</b>.'
      +(L.live?'<br><i>… '+azEsc(L.live.slice(-160))+'</i>':''),'rec'); };
  rec.recognizing=function(r,e){ if(token===AZ.token) L.live=L.texts.concat(e.result.text).join(' '); };
  rec.recognized=function(r,e){ if(token!==AZ.token||e.result.reason!==sdk.ResultReason.RecognizedSpeech) return;
    var j={}; try{ j=JSON.parse(e.result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult)||'{}'); }catch(x){}
    L.segs.push(j); L.texts.push(e.result.text); L.live=L.texts.join(' '); };
  rec.canceled=function(r,e){ if(token!==AZ.token||e.reason!==sdk.CancellationReason.Error) return;
    azEnd(); azStatus(azErrMsg((e.errorDetails||'')+' '+(e.errorCode!=null?e.errorCode:'')),'err'); };
  L.timer=setInterval(tick,500); tick();
  rec.startContinuousRecognitionAsync(function(){},function(err){ if(token!==AZ.token) return; azEnd(); azStatus(azErrMsg(err),'err'); });
}
function azLongStop(){
  var L=AZ.long, rec=AZ.rec; if(!L||!rec||L.stopping) return;
  L.stopping=true; azStatus('⏳ Đang chấm cả bài…');
  rec.stopContinuousRecognitionAsync(function(){ if(L.token===AZ.token) azLongFinish(L); },
    function(err){ if(L.token!==AZ.token) return; azEnd(); azStatus(azErrMsg(err),'err'); });
}
function azLongFinish(L){
  if(L.done) return; L.done=true; azEnd();
  var at=azMerge(L.segs,L.ref);
  if(!at){ azStatus('Máy không nghe được gì — đọc to, rõ và gần micro hơn rồi thử lại.','err'); return; }
  at.t=Date.now(); azHistAdd(L.ref,at);
  azShowAttempt(at,false); azRenderHist(); azStatus('');
}
// so khớp từ (LCS): cặp [i ref, j hyp], i hoặc j = -1 khi bên kia không có
function azAlign(a, b){
  var n=a.length, m=b.length, D=[], i, j;
  for(i=0;i<=n;i++){ D.push(new Array(m+1).fill(0)); }
  for(i=n-1;i>=0;i--) for(j=m-1;j>=0;j--) D[i][j]=a[i]===b[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
  var out=[]; i=0; j=0;
  while(i<n||j<m){
    if(i<n&&j<m&&a[i]===b[j]){ out.push([i++,j++]); }
    else if(j<m&&(i>=n||D[i][j+1]>=D[i+1][j])){ out.push([-1,j++]); }
    else out.push([i++,-1]);
  }
  return out;
}
// ghép điểm như mẫu "continuous" của Microsoft: Fluency theo thời lượng, Accuracy/Completeness tính lại trên cả bài
function azMerge(segs, ref){
  var hyp=[], flu=[], dur=[], pro=[], texts=[];
  segs.forEach(function(j){ var at=azParse(j,''); if(!at) return;
    var d=((j.NBest[0].Words)||[]).reduce(function(a,w){ return a+(+w.Duration||0); },0);
    if(at.s[1]!=null&&d>0){ flu.push(at.s[1]); dur.push(d); }
    if(at.s[3]!=null) pro.push(at.s[3]);
    if(at.h) texts.push(at.h);
    at.w.forEach(function(w){ if(w.e!=='Omission'&&w.e!=='Insertion'&&azKey(w.w)) hyp.push(w); }); });
  if(!hyp.length) return null;
  var refW=azKey(ref).split(' ').filter(Boolean);
  var words=[], match=0;
  azAlign(refW,hyp.map(function(w){ return azKey(w.w); })).forEach(function(p){
    if(p[0]>=0&&p[1]>=0){ match++; words.push(hyp[p[1]]); }
    else if(p[1]>=0) words.push(Object.assign({},hyp[p[1]],{e:'Insertion'}));
    else words.push({w:refW[p[0]],a:null,e:'Omission',ub:false,mb:false,mono:false,ph:[]});
  });
  var said=words.filter(function(w){ return w.e!=='Omission'&&w.e!=='Insertion'&&w.a!=null; });
  var avg=function(a){ return a.length?a.reduce(function(x,y){ return x+y; },0)/a.length:null; };
  var acc=avg(said.map(function(w){ return w.a; }));
  var totD=dur.reduce(function(x,y){ return x+y; },0);
  var fl=totD?flu.reduce(function(x,v,k){ return x+v*dur[k]; },0)/totD:null;
  var comp=refW.length?Math.min(100,match/refW.length*100):null;
  var pr=avg(pro);
  var parts=[acc,fl,comp].concat(pr!=null?[pr]:[]).map(function(v){ return v==null?0:v; }).sort(function(x,y){ return x-y; });
  var tot=pr!=null?parts[0]*0.4+parts[1]*0.2+parts[2]*0.2+parts[3]*0.2:parts[0]*0.6+parts[1]*0.2+parts[2]*0.2;
  return {s:[acc,fl,comp,pr,tot], h:texts.join(' '), w:words};
}

// ---- lịch sử (gọn: không lưu từng âm) ----
function azHistAdd(ref, at){
  var H=azHist(), k=azKey(ref), arr=H[k]||(H[k]=[]);
  arr.push({t:at.t, s:at.s.map(function(v){ return v==null?null:Math.round(v); }), h:at.h,
    w:at.w.map(function(x){ return [x.w, x.a==null?null:Math.round(x.a), x.e==='None'?0:x.e, (x.ub?1:0)|(x.mb?2:0)|(x.mono?4:0)]; })});
  if(arr.length>AZ_HIST_MAX) arr.splice(0,arr.length-AZ_HIST_MAX);
  azHistSave();
}
function azFromHist(r){
  return {t:r.t, s:r.s||[], h:r.h||'', w:(r.w||[]).map(function(x){
    return {w:x[0], a:x[1], e:x[2]||'None', ub:!!(x[3]&1), mb:!!(x[3]&2), mono:!!(x[3]&4), ph:null}; })};
}

// ---- hiển thị kết quả 1 lần thu ----
function azShowAttempt(at, fromHist){
  AZ.viewing=at;
  var it=azItem(), ref=azText(it);
  var tiles=AZ_LBL.map(function(l,i){ var v=at.s[i];
    return '<div class="az-tile '+azCls(v)+(i===4?' main':'')+'"><b>'+azR(v)+'</b><span>'+l[0]+'</span><small>'+l[1]+'</small></div>'; }).join('');
  var words=at.w.map(function(x,i){
    var c=x.e==='Omission'?'omit':x.e==='Insertion'?'ins':azCls(x.a);
    var tip=x.e==='Omission'?'Bỏ sót':x.e==='Insertion'?'Đọc thừa':'Điểm '+azR(x.a)+'/100';
    return (x.ub?'<span class="az-brk" title="Ngắt nghỉ không cần thiết trước từ này">⏸</span>':'')
      +(x.mb?'<span class="az-brk" title="Nên ngắt nghỉ trước từ này (chỗ dấu phẩy, dấu chấm)">⤳</span>':'')
      +'<button class="az-w '+c+'" data-i="'+i+'" title="'+tip+' — bấm để xem từng âm">'+azEsc(x.w)+(x.e==='Insertion'?'<sup>+</sup>':'')+'</button>';
  }).join(' ');
  var mono=at.w.some(function(x){ return x.mono; });
  azEl('azRes').innerHTML=
    (fromHist?'<div class="az-from">🕘 Lần thu gần nhất của câu này: '+azTime(at.t)+' · bấm 🎙 để thu lần mới</div>':'')
    +'<div class="az-tiles">'+tiles+'</div>'
    +'<div class="az-words">'+words+'</div>'
    +(mono?'<div class="az-tip">🎵 Giọng hơi đều đều — nhấn mạnh từ khoá và lên/xuống giọng rõ hơn.</div>':'')
    +(at.s[3]==null&&!fromHist?'<div class="az-tip">ℹ️ Azure chỉ chấm ngữ điệu (Prosody) khi chọn giọng chấm en-US trong ⚙️ Cài đặt.</div>':'')
    +'<div class="az-legend"><span class="good">≥80 tốt</span><span class="mid">60–79 tạm</span><span class="low">&lt;60 cần sửa</span>'
    +'<span class="omit">bỏ sót</span><span class="ins">đọc thừa<sup>+</sup></span> ⏸ ngắt sai chỗ · ⤳ thiếu ngắt · <b>bấm vào từ</b> để xem từng âm</div>'
    +'<div class="az-detail" id="azDetail"></div>'
    +'<div class="az-cmp"><div><span>Câu mẫu</span>'+azEsc(ref)+'</div><div><span>Máy nghe được</span>'+azEsc(at.h||'(không có)')+'</div></div>';
  azEl('azRes').querySelectorAll('.az-w').forEach(function(b){ b.onclick=function(){ azWord(+b.dataset.i); }; });
}
function azWord(i){
  var at=AZ.viewing; if(!at||!at.w[i]) return; var x=at.w[i];
  azEl('azRes').querySelectorAll('.az-w').forEach(function(b){ b.classList.toggle('sel',+b.dataset.i===i); });
  var ph;
  if(x.ph===null) ph='<div class="az-mut">Lịch sử chỉ lưu điểm từng từ — bấm 🎙 thu lại để xem điểm từng âm.</div>';
  else if(!x.ph.length) ph='<div class="az-mut">'+(x.e==='Omission'?'Từ này bị bỏ sót nên không có điểm từng âm.':x.e==='Insertion'?'Từ đọc thừa — không có trong câu mẫu.':'Không có dữ liệu từng âm.')+'</div>';
  else ph='<div class="az-phs">'+x.ph.map(function(p){
      return '<span class="az-ph '+azCls(p.a)+'"><b>'+(p.p?'/'+azEsc(p.p)+'/':'?')+'</b><i>'+azR(p.a)+'</i>'
        +(p.alt&&p.a!=null&&p.a<80?'<em>nghe như /'+azEsc(p.alt)+'/</em>':'')+'</span>'; }).join('')+'</div>'
    +(x.ph.some(function(p){ return !p.p; })?'<div class="az-mut">Giọng chấm en-GB không trả tên âm IPA — đổi sang en-US trong ⚙️ để xem.</div>':'');
  var errs=[]; if(AZ_ERR[x.e]) errs.push(AZ_ERR[x.e]); if(x.ub&&x.e!=='UnexpectedBreak') errs.push('ngắt nghỉ sai chỗ trước từ này'); if(x.mb&&x.e!=='MissingBreak') errs.push('nên ngắt nghỉ trước từ này');
  azEl('azDetail').innerHTML='<div class="az-dh"><b>'+azEsc(x.w)+'</b> <span class="az-sc '+azCls(x.a)+'">'+azR(x.a)+'/100</span>'
    +(errs.length?' <span class="az-err">'+azEsc(errs.join(' · '))+'</span>':'')+' <button class="az-say" id="azSayW">🔊 Nghe từ này</button></div>'+ph;
  azEl('azSayW').onclick=function(){ azSpeak(x.w); };
}
function azRenderHist(){
  var it=azItem(), box=azEl('azHist'), k=azKey(azText(it)), arr=azHist()[k]||[];
  if(!arr.length){ box.innerHTML='<div class="az-mut">📈 Chưa có lần thu nào cho câu này — bấm 🎙 Thu &amp; chấm để bắt đầu.</div>'; return; }
  var pron=arr.map(function(r){ return r.s[4]; }), best=Math.max.apply(null,pron.map(function(v){ return +v||0; }));
  var lastV=pron[pron.length-1], delta=arr.length>1?Math.round((+lastV||0)-(+pron[0]||0)):null;
  var bars=arr.map(function(r){ var v=r.s[4]; return '<span class="'+azCls(v)+'" style="height:'+Math.max(4,Math.min(100,+v||0))+'%" title="'+azTime(r.t)+' · Tổng '+azR(v)+'"></span>'; }).join('');
  var rows=arr.slice().reverse().slice(0,10).map(function(r,n){ var idx=arr.length-1-n;
    return '<button class="az-hr" data-i="'+idx+'"><span>'+azTime(r.t)+'</span><b class="'+azCls(r.s[4])+'">'+azR(r.s[4])+'</b>'
      +'<small title="Chính xác · Trôi chảy · Đầy đủ · Ngữ điệu">CX '+azR(r.s[0])+' · TC '+azR(r.s[1])+' · ĐĐ '+azR(r.s[2])+' · NĐ '+azR(r.s[3])+'</small></button>'; }).join('');
  box.innerHTML='<div class="az-hh"><b>📈 Tiến bộ câu này</b><span>'+arr.length+' lần · tốt nhất <b>'+Math.round(best)+'</b> · gần nhất <b>'+azR(lastV)+'</b>'
    +(delta!=null?' · so với lần đầu <b class="'+(delta>=0?'up':'down')+'">'+(delta>=0?'+':'')+delta+'</b>':'')+'</span>'
    +'<button class="az-clr" id="azClr">Xoá lịch sử câu này</button></div>'
    +'<div class="az-bars" title="Điểm Tổng từng lần thu (vạch đứt = 80)">'+bars+'</div>'
    +'<div class="az-hl">'+rows+'</div>'+(arr.length>10?'<div class="az-mut">Đang hiện 10 lần gần nhất (lưu tối đa '+AZ_HIST_MAX+' lần).</div>':'');
  box.querySelectorAll('.az-hr').forEach(function(b){ b.onclick=function(){ azShowAttempt(azFromHist(arr[+b.dataset.i]),true); }; });
  azEl('azClr').onclick=function(){ if(!confirm('Xoá toàn bộ lịch sử chấm phát âm của câu này?')) return;
    delete azHist()[k]; azHistSave(); azEl('azRes').innerHTML=''; azRenderHist(); };
}

// ---- gắn sự kiện ----
(function(){
  var ob=azEl('azOpenBtn'); if(ob) ob.onclick=function(){ azOpen(0); };
  azEl('azClose').onclick=azClose;
  azEl('azOv').addEventListener('click',function(e){ if(e.target===this) azClose(); });
  azEl('azPrev').onclick=function(){ azGo(-1); };
  azEl('azNext').onclick=function(){ azGo(1); };
  azEl('azWhole').onclick=azToggleWhole;
  azEl('azChunk').onclick=azToggleChunk;
  azEl('azListen').onclick=function(){ var it=azItem(); if(it) azSpeak(azText(it),true); };
  azEl('azLoop').onclick=azToggleLoop; azShowLoop();
  azEl('azGap').value=localStorage.getItem(AZ_GAP_KEY)||AZ_GAP_DEFAULT;
  azEl('azGap').onchange=function(e){ try{ localStorage.setItem(AZ_GAP_KEY,e.target.value); }catch(err){} };
  azEl('azRecBtn').onclick=azRecord;
  azEl('azMine').onclick=function(){ if(AZ.mineURL) azPlayURL(AZ.mineURL); };
  azEl('azRate').oninput=function(e){ azSaveField('rate',+e.target.value); azEl('azRateVal').textContent=azRateTxt(e.target.value); };
  azEl('azLocale').onchange=function(e){ azSaveField('locale',e.target.value); azFillSettings(); };
  azEl('azVoice').onchange=function(e){ azSaveField('voice',e.target.value); };
  azEl('azShowKey').onchange=function(e){ azEl('azKey').type=e.target.checked?'text':'password'; };
  azEl('azSave').onclick=function(){ azSaveSettings(azReadForm()); azFillSettings(); azEl('azSet').open=true;
    azSetMsg(azReady()?'✓ Đã lưu':'Đã lưu — còn thiếu key hoặc region.',azReady()?'ok':'err'); };
  azEl('azTest').onclick=function(){
    azSaveSettings(azReadForm()); azFillSettings(); azEl('azSet').open=true;
    if(!azReady()){ azSetMsg('Nhập key và region trước.','err'); return; }
    azSetMsg('⏳ Đang kiểm tra…');
    azTtsURL('Hello! Your Azure key works.').then(function(url){ azSetMsg('✓ Key hợp lệ — đang phát thử giọng mẫu.','ok'); azPlayURL(url); })
      .catch(function(e){ azSetMsg(azErrMsg(e.message),'err'); });
  };
  // phím tắt khi bảng đang mở: ← → đổi câu, Esc đóng (chặn phím ← → của trang chính)
  window.addEventListener('keydown',function(e){
    if(!AZ.open) return;
    if(e.key==='Escape'){ e.preventDefault(); e.stopImmediatePropagation(); azClose(); return; }
    var t=e.target.tagName; if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT') return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); e.stopImmediatePropagation(); azGo(e.key==='ArrowRight'?1:-1); }
  },true);
})();
