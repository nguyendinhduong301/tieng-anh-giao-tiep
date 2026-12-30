const $=s=>document.querySelector(s), esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const paths=['M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15','M5 16 2 6l13-4 1 3M8 8h14v13H8Z','M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z','M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4','M6 21V3h12v18l-6-4Z','M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-9q6 6 0 12','M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6','M19 12H5m6-6-6 6 6 6','M5 12h14m-6-6 6 6-6 6','M4 12l5 5L20 6']
function icon(i,f=false){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(f?'#6551ec':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'}
const titles=['Sổ từ vựng','Flashcard','Nghe chép chính tả','Giao tiếp AI'],topics=['Quán cà phê','Chào hỏi','Du lịch','Mua sắm','Công việc','Nhà hàng'],emoji=['☕','👋','✈️','🛍️','💼','🍜'],colors=['#ffead0','#fff3c6','#def2ff','#fce3ef','#e8e6ff','#dbf6e9']
const data=`To go|Mang đi|Can I get this to go?|tə ɡoʊ
For here|Dùng tại quán|Is that for here or to go?|fər hɪr
Iced latte|Cà phê sữa đá kiểu Ý|I'd like an iced latte, please.|aɪst ˈlɑteɪ
Less ice|Ít đá|Can I have less ice?|lɛs aɪs
Oat milk|Sữa yến mạch|Do you have oat milk?|oʊt mɪlk
Decaf|Cà phê đã khử caffeine|Could you make that decaf?|ˈdiːkæf
Refill|Rót thêm|May I get a refill?|ˈriːfɪl
On the side|Để riêng|Could I have the cream on the side?|ɑn ðə saɪd
Cut back on|Cắt giảm|I'm trying to cut back on sugar these days.|kʌt bæk ɑn
Run out of|Hết sạch|We've run out of oat milk, but we still have almond milk.|rʌn aʊt əv
Usual|Món quen|I'll have my usual unless there's something new you'd recommend.|ˈjuːʒuəl
On the house|Quán mời|Since you've been waiting so long, this one's on the house.|ɑn ðə haʊs
Hi there|Chào bạn|Hi there, I'm Sam.|haɪ ðɛr
Nice to meet you|Rất vui được gặp bạn|Nice to meet you, Anna.|naɪs tə miːt ju
How's it going?|Dạo này thế nào?|Hey, how's it going?|haʊz ɪt ˈɡoʊɪŋ
Long time no see|Lâu rồi không gặp|Long time no see, Ben!|lɔŋ taɪm noʊ siː
Catch up|Hàn huyên|Let's catch up over lunch tomorrow.|kætʃ ʌp
Up to|Đang làm gì|What have you been up to lately?|ʌp tə
Drop by|Ghé qua|Feel free to drop by after work.|drɑp baɪ
See you around|Hẹn gặp lại|I'll see you around campus.|siː ju əˈraʊnd
Run into|Tình cờ gặp|I didn't expect to run into you here.|rʌn ˈɪntu
Keep in touch|Giữ liên lạc|Let's keep in touch even after you move abroad.|kiːp ɪn tʌtʃ
Ring a bell|Nghe quen|Your name rings a bell, but I can't place you.|rɪŋ ə bɛl
Mutual friend|Bạn chung|I think we met through a mutual friend last summer.|ˈmjuːtʃuəl frɛnd
Gate|Cửa ra máy bay|Where is gate five?|ɡeɪt
Ticket|Vé|One ticket to London, please.|ˈtɪkɪt
Passport|Hộ chiếu|Here's my passport.|ˈpæspɔrt
Check in|Làm thủ tục|I'd like to check in.|tʃɛk ɪn
Window seat|Ghế cạnh cửa sổ|Could I get a window seat?|ˈwɪndoʊ siːt
Get off|Xuống xe|Where should I get off for the museum?|ɡɛt ɔf
Round trip|Khứ hồi|How much is a round trip?|raʊnd trɪp
Luggage|Hành lý|Can I leave my luggage here?|ˈlʌɡɪdʒ
Layover|Thời gian quá cảnh|Is a two-hour layover enough to change terminals?|ˈleɪˌoʊvər
Miss a flight|Lỡ chuyến bay|What happens if I miss my connecting flight?|mɪs ə flaɪt
Get around|Đi lại|What's the easiest way to get around without a car?|ɡɛt əˈraʊnd
Fully booked|Kín chỗ|If the hotel is fully booked, could you recommend another one?|ˈfʊli bʊkt
Price|Giá|What's the price?|praɪs
Size|Cỡ|Do you have my size?|saɪz
Cash|Tiền mặt|Can I pay in cash?|kæʃ
Receipt|Hóa đơn|Can I get a receipt?|rɪˈsiːt
Try on|Thử đồ|Could I try this on?|traɪ ɑn
Fit|Vừa vặn|These shoes don't fit me.|fɪt
On sale|Đang giảm giá|Is this jacket still on sale?|ɑn seɪl
Refund|Hoàn tiền|I'd like a refund, please.|ˈriːfʌnd
Exchange|Đổi hàng|Could I exchange this for a smaller size without the receipt?|ɪksˈtʃeɪndʒ
In stock|Còn hàng|Do you know when these will be back in stock?|ɪn stɑk
Worth it|Đáng tiền|I'm not sure it's worth it at that price.|wɝθ ɪt
Look around|Xem qua|I'd like to look around a bit before I decide.|lʊk əˈraʊnd
Meeting|Cuộc họp|When is the meeting?|ˈmiːtɪŋ
Report|Báo cáo|Here's my report.|rɪˈpɔrt
Busy|Bận|Are you busy now?|ˈbɪzi
Break|Giờ nghỉ|Let's take a break.|breɪk
Deadline|Hạn chót|Can we move the deadline to Friday?|ˈdɛdˌlaɪn
Follow up|Trao đổi tiếp|I'll follow up by email tomorrow.|ˈfɑloʊ ʌp
Go over|Xem lại|Can we go over the numbers together?|ɡoʊ ˈoʊvər
Take over|Tiếp quản|Could you take over this task?|teɪk ˈoʊvər
Wrap up|Kết thúc|Let's wrap up before the next meeting starts.|ræp ʌp
Bring up|Đề cập|I'm glad you brought that up during the call.|brɪŋ ʌp
Fall behind|Chậm tiến độ|If we fall behind again, we'll need to adjust the schedule.|fɔl bɪˈhaɪnd
On track|Đúng tiến độ|Despite the delay, we're still on track to finish by Friday.|ɑn træk
Menu|Thực đơn|Can I see the menu?|ˈmɛnjuː
Table|Bàn|A table for two, please.|ˈteɪbəl
Water|Nước|Some water, please.|ˈwɔtər
Bill|Hóa đơn|Can we have the bill?|bɪl
Order|Gọi món|We're ready to order now.|ˈɔrdər
Spicy|Cay|Could you make it less spicy?|ˈspaɪsi
Recommend|Gợi ý|What would you recommend for lunch?|ˌrɛkəˈmɛnd
Dessert|Món tráng miệng|Would you like to share a dessert?|dɪˈzɝt
Allergic to|Dị ứng với|I'm allergic to peanuts, so could you check the ingredients?|əˈlɝdʒɪk tə
Split the bill|Chia tiền|Would you mind if we split the bill evenly?|splɪt ðə bɪl
Reservation|Đặt bàn|I made a reservation under the name Parker for seven tonight.|ˌrɛzərˈveɪʃən
Leave out|Bỏ ra|Would it be possible to leave out the onions in my salad?|liːv aʊt`.split('\n').map(s=>s.split('|'))
const art=`<svg class=art viewBox="0 0 220 208"><ellipse fill="#eebc7b" opacity=".55" cx="126" cy="179" rx="86" ry="13"/><g fill="#879562"><path d="M160 163Q150 73 201 37Q220 93 160 163M174 154Q188 94 224 97Q226 132 174 154"/><path fill="#aab47b" d="M169 163Q125 95 149 68Q179 91 169 163"/></g><g fill="none" stroke="#fffaf1" stroke-width="6" stroke-linecap="round"><path d="M75 67C54 48 96 42 78 19M98 65C85 53 112 44 105 34"/></g><ellipse cx="99" cy="166" rx="86" ry="18" fill="#c98350"/><ellipse cx="99" cy="161" rx="86" ry="17" fill="#fff6db"/><path d="M148 98Q201 85 177 124Q166 138 138 138" fill="none" stroke="#fff7de" stroke-width="13"/><path d="M34 89Q35 165 88 166Q151 171 155 89" fill="#e2ae77"/><path d="M34 89Q38 164 92 161Q137 154 140 90" fill="#fff7e5"/><ellipse cx="94" cy="89" rx="61" ry="20" fill="#fffdf2"/><ellipse cx="94" cy="91" rx="54" ry="15" fill="#884324"/><ellipse cx="94" cy="93" rx="48" ry="12" fill="#c77b42"/><path fill="#ffe9bc" d="M95 101Q47 84 82 86Q93 86 95 90Q107 81 119 88Q126 93 95 101"/><g fill="#80442c" stroke="#b67952" stroke-width="2"><ellipse cx="32" cy="180" rx="10" ry="6" transform="rotate(30 32 180)"/><ellipse cx="55" cy="188" rx="10" ry="6" transform="rotate(-30 55 188)"/></g></svg>`
let page=1,t=0,n=0,back=false,l=0,book=JSON.parse(localStorage.speakbook||'{}'),known=JSON.parse(localStorage.learned||'[]'),locale='en-US',rec,session,historyList=[],epoch=0
function persist(){localStorage.speakbook=JSON.stringify(book);localStorage.learned=JSON.stringify(known)}
function speak(str,lang='en-US'){if(!window.speechSynthesis)return alert('Trình duyệt chưa hỗ trợ đọc.');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(str);u.lang=lang;u.rate=.9;u.voice=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-')===lang)||null;if(page===3&&!u.voice)$('#status').textContent='Máy chưa có giọng '+lang+'. Trình duyệt có thể dùng giọng mặc định.';u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))alert('Không phát được âm thanh. Hãy kiểm tra giọng đọc tiếng Anh trên máy.')};speechSynthesis.speak(u)}
window.speechSynthesis?.getVoices()
function go(i){epoch++;rec?.abort();window.speechSynthesis?.cancel();page=i;n=0;back=false;render()}
function render(){
$('nav').innerHTML=titles.map((x,i)=>`<button class="${i===page?'active':''}" onclick="go(${i})">${icon(i)}${x}</button>`).join('')
$('main').innerHTML='<h1>'+['Sổ từ vựng','Flashcard theo chủ đề',titles[2],titles[3]][page]+'</h1><p>'+['Lưu từ mới và ôn lại những từ bạn chưa nhớ.','Lật thẻ, nghe phát âm và ghi nhớ từ vựng giao tiếp hằng ngày.','Nghe câu tiếng Anh và gõ lại những gì bạn nghe được.','Chọn giọng nói và bắt đầu trò chuyện bằng tiếng Anh.'][page]+'</p>'
if(page===0)return notebook()
if(page===3)return chat()
$('main').innerHTML+=`<div class=grid><aside><section><h3>Chủ đề</h3>${topics.map((x,i)=>`<button class="topic ${t===i?'active':''}" onclick="t=${i};go(page)"><span class=emoji style="--bg:${colors[i]}">${emoji[i]}</span>${x}<small>${page===1?'12 từ':'12 câu'}</small></button>`).join('')}</section></aside><section id=work></section></div>`
draw()}
function move(d){n=(n+d+(page===1?12:4))%(page===1?12:4);back=false;draw()}
function draw(){let i=t*12+n+(page===2?4*l:0),[w,v,s,ipa]=data[i],k=known.includes(i)
$('#work').innerHTML=`<div class=row><b>${topics[t]}</b><small>${page===1?'Thẻ':'Câu'} <b style="color:#6551ec">${n+1}</b> / ${page===1?12:4}</small></div><div class=bar><div style="width:${(n+1)*100/(page===1?12:4)}%"></div></div>`
if(page===2){$('#work').innerHTML+=`<div class=center>${['Cơ bản','Trung cấp','Nâng cao'].map((a,j)=>`<button class="${j===l?'active':''}" onclick="l=${j};n=0;draw()">${a}</button>`).join('')}</div><br><div class=center><button class=primary onclick="speak(data[${i}][2])">${icon(5)} Nghe câu</button></div><textarea rows=4 placeholder="Nhập câu tiếng Anh…"></textarea><div class=row><button onclick="move(-1)">${icon(7)}</button><button class=primary id=check>Kiểm tra</button><button onclick="move(1)">Câu sau ${icon(8)}</button></div><div id=result role=status></div>`
let norm=x=>x.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const box=$('textarea'),result=$('#result')
box.maxLength=1000
box.oninput=()=>result.replaceChildren()
$('#check').onclick=()=>{
 const typed=norm(box.value)
 if(!typed){result.textContent='Hãy nhập câu bạn nghe được.';return}
 const errors=compareWords(typed.split(' '),norm(s).split(' '))
 chime(!errors.length)
 result.replaceChildren()
 if(!errors.length){result.innerHTML='<b style="color:#09805b">✓ Chính xác!</b>';return}
 for(const error of errors){
   const line=document.createElement('div')
   line.textContent=error
   result.append(line)
 }
 const reveal=document.createElement('button')
 reveal.textContent='Hiện tất cả'
 reveal.onclick=()=>{const answer=document.createElement('strong');answer.textContent=s;reveal.replaceWith(answer)}
 result.append(reveal)
};return}
$('#work').innerHTML+=`<div class=card tabindex=0 onclick="back=!back;draw()" onkeydown="if(event.target===this&&event.key==='Enter'){this.click();$('.card').focus()}" style="${t?'background:'+colors[t]+';color:#252946':''}">${t?'<span class=art style="font-size:82px;transform:rotate(-12deg)">'+emoji[t]+'</span>':art}<button class=save aria-label="Lưu hoặc bỏ lưu" onclick="event.stopPropagation();if(book[${i}])delete book[${i}];else book[${i}]=data[${i}];persist();draw()">${icon(4,!!book[i])}</button><h2>${back?v:w}</h2><span>${back?s:ipa?'/'+ipa+'/':''}</span><button class=sound aria-label="Nghe phát âm" onclick="event.stopPropagation();speak(data[${i}][${back?2:0}])">${icon(5)}</button><div class=hint>${icon(6)} Chạm để lật thẻ</div></div><div class="row actions"><button aria-label="Thẻ trước" onclick="move(-1)">${icon(7)}</button><button class="${k?'active':'primary'}" onclick="mark(${i});move(1)">${icon(9)} ${k?'Đã nhớ · Ôn lại':'Đã nhớ'}</button><button onclick="move(1)">Thẻ sau ${icon(8)}</button></div>`}
function mark(i){known=known.includes(i)?known.filter(x=>x!==i):[...known,i];persist()}
function notebook(){$('main').innerHTML+=`<section><form class=row><input required placeholder="Từ tiếng Anh"><input required placeholder="Nghĩa tiếng Việt"><input placeholder="Phiên âm IPA" aria-label="Phiên âm IPA"><button class=primary>+ Thêm từ</button></form><div class=row><input id=q placeholder="Tìm từ…" oninput="list()"><select onchange="list()"><option>Tất cả</option><option>Cần ôn</option><option>Đã nhớ</option></select></div><div id=list></div></section>`
$('form').onsubmit=e=>{e.preventDefault();let [a,b,ipa]=Array.from($('form').querySelectorAll('input'),x=>x.value.trim());if(!a||!b)return;let id=Object.keys(book).find(i=>book[i][0].toLowerCase()===a.toLowerCase())||Date.now();book[id]=[a,b,"",ipa.replace(/^\/|\/$/g,"")||book[id]?.[3]||""];persist();notebookReset()};list()}
function notebookReset(){render()}
function list(){let f=$('select').selectedIndex;$('#list').innerHTML=Object.keys(book).filter(i=>(!f||known.includes(+i)===(f===2))&&book[i].join(' ').toLowerCase().includes($('#q').value.toLowerCase())).sort((a,b)=>known.includes(+a)-known.includes(+b)).map(i=>`<article class=row><b style="overflow-wrap:anywhere">${esc(book[i][0])} ${pron(book[i])} · ${esc(book[i][1])}</b><div class=center><button onclick="speak(book[${i}][0])">${icon(5)}</button><button onclick="mark(${i});list()">${known.includes(+i)?'Đã nhớ':'Cần ôn'}</button><button onclick="delete book[${i}];persist();list()">Xóa</button></div></article>`).join('')||'<p>Chưa có từ phù hợp. Bạn có thể lưu từ bằng biểu tượng đánh dấu trên thẻ.</p>'}
let engine
function chat(){
$('main').innerHTML+=`<section><div class=center>${['🇺🇸 Mỹ','🇬🇧 Anh','🇦🇺 Úc'].map((x,i)=>{let a=['en-US','en-GB','en-AU'][i];return `<button class="${locale===a?'active':''}" onclick="locale='${a}';historyList=[];session=null;go(3)">${x}</button>`}).join('')}</div><div id=log></div><small id=status>AI chạy trên máy. Lần đầu có thể cần tải mô hình khoảng 1 GB qua Wi-Fi. Giọng đọc tùy thiết bị.</small><form class=row><button type=button id=mic>${icon(3)} Nói</button><input required placeholder="Type your reply…" maxlength=600><button class=primary>Gửi</button></form></section>`
if(!historyList.length)historyList.push({role:'assistant',content:{'en-US':"Hey! How's your day going?",'en-GB':"Hi there! What have you been up to today?",'en-AU':"G'day! What are you up to this weekend?"}[locale]})
messages()
$('#mic').onclick=()=>{let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return $('#status').textContent='Máy chưa hỗ trợ nhận giọng nói. Hãy nhập câu hoặc dùng Chrome.';window.speechSynthesis?.cancel();let id=epoch;rec=new R();rec.lang=locale;rec.onresult=e=>{if(id===epoch){$('input').value=e.results[0][0].transcript;$('#status').textContent='Kiểm tra câu rồi nhấn Gửi.'}};rec.onerror=()=>{if(id===epoch)$('#status').textContent='Không nhận được giọng nói. Kiểm tra quyền mic và thử lại.'};$('#status').textContent='Đang nghe…';rec.start()}
$('form').onsubmit=async e=>{e.preventDefault();let input=$('input'),content=input.value.trim(),id=epoch;if(!content||input.disabled)return;input.disabled=true;$('#mic').disabled=true;let status=$('#status');status.textContent='Đang chuẩn bị AI…';let prompt='You are a friendly native English conversation partner from '+({'en-US':'the US','en-GB':'England','en-AU':'Australia'}[locale])+'. Use natural local English. Respond directly in English in one short sentence then ask a related question. No markdown.',turn={role:'user',content},reply
try{
if(window.LanguageModel&&await LanguageModel.availability()!=='unavailable'){
let model=session||await LanguageModel.create({initialPrompts:[{role:'system',content:prompt+' You opened with: '+historyList[0].content}]});if(id!==epoch)return;session=model;reply=await model.prompt(content)
}else{
if(!navigator.gpu)throw Error()
if(!engine){if(!confirm('Tải AI về trình duyệt? Cần khoảng 1 GB dữ liệu và thiết bị có WebGPU.')){status.textContent='Đã hủy tải AI.';return}
let lib=await import('https://esm.run/@mlc-ai/web-llm@0.2.79');engine=await lib.CreateMLCEngine('Qwen2.5-1.5B-Instruct-q4f16_1-MLC',{initProgressCallback:r=>status.textContent=r.text})}
if(id!==epoch)return
let res=await engine.chat.completions.create({messages:[{role:'system',content:prompt+' Opening question: '+historyList[0].content},...historyList.slice(1).slice(-8),turn],max_tokens:100});reply=res.choices[0].message.content}
if(id!==epoch)return;historyList.push(turn,{role:'assistant',content:reply});input.value='';messages();status.textContent='Đến lượt bạn.';speak(reply,locale)
}catch{status.textContent='Không khởi động được AI. Hãy thử Chrome trên máy tính có WebGPU, kiểm tra mạng và dung lượng trống.'}finally{input.disabled=false;if(id===epoch){$('#mic').disabled=false;input.focus()}}}}
function messages(){$('#log').innerHTML=historyList.map(({role,content},i)=>`<div class="bubble ${role==='user'?'me':''}" style="overflow-wrap:anywhere">${esc(content)}${role==='assistant'?'<button aria-label="Nghe" onclick="speak(historyList['+i+'].content,locale)">'+icon(5)+'</button>':''}</div>`).join('')}
render()
function pron(row){
 const ipa=data.find(d=>d[0].toLowerCase()===row[0].toLowerCase())?.[3]||row[3]
 return ipa?'<small style="font-weight:400">/'+esc(ipa)+'/</small>':''
}
function compareWords(a,b){
 const n=a.length,m=b.length
 const d=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i+j))
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)
 d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]:1+Math.min(d[i-1][j-1],d[i][j-1],d[i-1][j])
 let i=n,j=m,errors=[]
 while(i||j){
 if(i&&j&&a[i-1]===b[j-1]){i--;j--;continue}
 if(i&&j&&d[i][j]===1+d[i-1][j-1]){errors.unshift('Từ '+i+' · “'+a[i-1]+'” chưa đúng');i--;j--}
 else if(i&&d[i][j]===1+d[i-1][j]){errors.unshift('Từ '+i+' · Thừa “'+a[i-1]+'”');i--}
 else{errors.unshift('Thiếu một từ ở vị trí '+j);j--}
 }
 return errors
}
let audioCtx
function chime(ok){
 try{
 audioCtx??=new (window.AudioContext||window.webkitAudioContext)()
 const c=audioCtx;c.resume()
 ;(ok?[880,1320]:[550,370]).forEach((hz,i)=>{
 const osc=c.createOscillator(),gain=c.createGain(),t=c.currentTime+.01+i*.145
 osc.frequency.value=hz;osc.type=ok?'sine':'triangle'
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.14,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+.39)
 osc.connect(gain).connect(c.destination);osc.start(t);osc.stop(t+.4)
 })
 }catch{}
}
