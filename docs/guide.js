"use strict";
const $ = id => document.getElementById(id)
const dict = {
  ko: ["사용 설명서","문서 검색","다운로드","처음 시작하기","요청 분석","디버깅","연결과 관리","첫 요청 캡처하기","예제 보기","자주 찾는 작업","캡처부터 응답 비교까지","HTTP·HTTPS 요청의 헤더와 본문을 읽고, JSON 값을 바꾼 뒤 두 응답을 비교해 보세요.","영어 화면은 HibiScope 0.1.0-beta.4와 0.1.0-beta.5에서 가상 쇼핑몰 데이터와 기기 상태로 만들었습니다. 허가받은 통신만 검사하세요.","검색 결과가 없습니다. 다른 단어로 검색하세요.","닫기","이미지 확대","언어","목차","설치 파일 확인","메뉴","상품 가격을 24에서 19로 바꾸고 비교하기"],
  en: ["User guide","Search the guide","Download","Get started","Inspect traffic","Debug","Connect & manage","Capture a request","Watch the demo","Popular tasks","From capture to comparison","Inspect HTTP and HTTPS requests, then change a JSON value and compare the results.","English screenshots from HibiScope 0.1.0-beta.4 and 0.1.0-beta.5 use simulated store traffic and device states. Inspect only authorized traffic.","No matches. Try a different search.","Close","Enlarge image","Language","Contents","Verify downloads","Menu","Change the product price from 24 to 19 and compare"],
  ja: ["ユーザーガイド","ガイドを検索","ダウンロード","はじめに","通信の確認","デバッグ","接続と管理","最初の通信を記録","操作例を見る","よく使う操作","記録から応答の比較まで","HTTP・HTTPS リクエストのヘッダーと本文を調べ、JSON の値を変更して結果を比較してみましょう。","英語の画面は HibiScope 0.1.0-beta.4 と 0.1.0-beta.5 で架空の通信と端末の状態を使って作成しました。許可された通信だけを検査してください。","一致する項目がありません。別の語で検索してください。","閉じる","画像を拡大","言語","目次","ファイルを検証","メニュー","商品価格を 24 から 19 に変更して比較する"]
}
const base = "https://github.com/devsepnine/hibiscope"
const packages = {
  ko: ["권장 설치", "업그레이드 명령"],
  en: ["Recommended installation", "Upgrade commands"],
  ja: ["推奨のインストール方法", "更新コマンド"]
}
const unavailable = {
  ko: ["이 장을 불러오지 못했습니다.", "다시 시도"],
  en: ["This chapter could not be loaded.", "Try again"],
  ja: ["この章を読み込めませんでした。", "再試行"]
}
const main = $("page"), nav = $("side"), query = $("query"), results = $("results")
const escapeText = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")
const pretty = s => escapeText(s).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
const number = n => String(n).padStart(2,"0")
const cache = new Map()
let lang, t, pages, serial = 0
const route = (id="",step="",l=lang) => "#/"+[l,id,step].filter(Boolean).join("/")
async function read(file) {
  const res = await fetch(file)
  if(!res.ok) throw Error(file)
  return (await res.text()).replaceAll("\r","")
}
// The same Markdown files are readable directly in the GitHub repository.
async function chapters(l) {
  if(cache.has(l)) return cache.get(l)
  const ids = JSON.parse(await read("chapters.json"))
  const results = await Promise.allSettled(ids.map(async (id,i)=>{
    const file = number(i+1)+"-"+id+".md"
    const [intro,...parts]=(await read(l+"/"+file)).split("\n---\n")[0].split(/^## /m)
    const lines=intro.trim().split("\n\n")
    if(!lines[2] || !parts.length) throw Error(file)
    const steps=parts.map(part=>{
      const [heading,copy,figure]=part.trim().split("\n\n")
      const image=figure.match(/\(\.\.\/images\/([a-z0-9-]+\.png)\)/)
      if(!image) throw Error(file)
      return {name:heading.replace(/^\d+\. /,""),warn:copy.startsWith("> "),body:copy.replace(/^> /,""),img:image[1]}
    })
    return {id,i,title:lines[0].slice(2),lead:lines[2],steps,file}
  }))
  const list = results.map((result,i)=>{
    if(result.status==="fulfilled") return result.value
    console.error(result.reason)
    return {id:ids[i], i, title:ids[i], failed:true}
  })
  if(!list.some(c=>c.failed)) cache.set(l,list)
  return list
}
function side(current) {
  const groups = {0:t[3],3:t[4],5:t[5],9:t[6]}
  nav.innerHTML='<a href="'+route()+'" '+(!current?'aria-current="page"':'')+'><span>⌂</span>'+t[0]+'</a>'+
    pages.map(c=>(groups[c.i]?'<h2>'+groups[c.i]+'</h2>':'')+
      '<a href="'+route(c.id)+'" '+(c===current?'aria-current="page"':'')+'><span>'+number(c.i+1)+'</span>'+escapeText(c.title)+'</a>').join("")+
    '<footer>HibiScope · 0.1.0-beta.5</footer>'
  const active=nav.querySelector("[aria-current]")
  if(active.offsetTop<nav.scrollTop || active.offsetTop+active.offsetHeight>nav.scrollTop+nav.clientHeight)
    nav.scrollTop=active.offsetTop-nav.clientHeight/2
}
function screen(img,title,lazy) {
  return '<button class="screen" aria-label="'+t[15]+' · '+escapeText(title)+'"><img src="images/'+img+'" alt="'+escapeText(title)+'" '+(lazy?'loading="lazy"':'')+'><span aria-hidden="true">⤢</span></button>'
}
function jump(c) {
  return '<a href="'+route(c.id)+'">'+escapeText(c.title)+'<b>→</b></a>'
}
function landing() {
  const areas = [
    ["Requests", "capture", 2],
    ["Request", "inspect", 1],
    ["Response", "inspect", 4],
    ["Filters", "filters", 1]
  ]
  const links = areas.map(([label,id,step],i) =>
    '<a href="'+route(id,step)+'"><b>'+(i+1)+'</b>'+label+'</a>').join("")
  const pins = areas.map(([label,id,step],i) =>
    '<a href="'+route(id,step)+'" title="'+label+'" aria-label="'+label+'">'+(i+1)+'</a>').join("")
  main.innerHTML='<div class="topline"><span class="tag">0.1.0-beta.5</span> macOS · Windows · Linux</div>'+
    '<h1>HibiScope '+t[0]+'</h1><p class="lead">'+t[11]+'</p>'+
    '<div class="ref"><a href="'+route("start")+'">'+packages[lang][0]+' · macOS Homebrew / Windows Scoop</a><a href="'+route("settings",3)+'">'+packages[lang][1]+' →</a></div>'+
    '<div class="actions"><a class="btn primary" href="'+route("capture")+'">'+t[7]+' <span>→</span></a><button class="btn" id="tour">▷　'+t[8]+'</button></div>'+
    '<div class="demo"><div class="map">'+screen("overview.png",pages[1].steps?.[2]?.name ?? t[0],false)+pins+'</div></div>'+
    '<div class="areas">'+links+'</div><p class="note">'+t[12]+'</p>'+
    '<h2 class="shortcuts">'+t[9]+'</h2><div class="jump">'+[0,2,5,7,9,12].map(i=>jump(pages[i])).join("")+'</div>'
  $("tour").onclick=()=>zoom("images/walkthrough.gif",t[10]+" · "+t[20])
}
function stepBody(s) {
  return s.body.split(/^```(?:bash|powershell)\n([\s\S]*?)\n```$/m)
    .map((part,i)=>i%2
      ? '<pre><code>'+escapeText(part)+'</code></pre>'
      : '<p class="'+(s.warn?'warn':'')+'">'+pretty(part.trim()).replaceAll("\\\n","<br>")+'</p>')
    .join("")
}
function article(c) {
  if(c.failed){
    const [message,retry]=unavailable[lang]
    main.innerHTML='<h1>'+number(c.i+1)+' · '+escapeText(c.title)+'</h1><p class="warn">'+message+'</p>'+
      '<button class="btn" id="retry">'+retry+'</button>'
    $("retry").onclick=load
    return
  }
  const readme=base+"/blob/main/README"+(lang==="en"?"":"."+lang)+".md#"
  const links=[["macOS · Homebrew","install-macos"],["Windows · Scoop","install-windows"],["Linux","install-linux"],[t[18],"verify"]]
    .map(([label,anchor])=>'<a href="'+readme+anchor+'">'+label+' ↗</a>').join("")
  const prev=pages[c.i-1], next=pages[c.i+1]
  main.innerHTML='<article><div class="topline"><a href="'+route()+'">'+t[0]+'</a> / <span class="tag">'+number(c.i+1)+' / '+pages.length+'</span></div>'+
    '<h1>'+escapeText(c.title)+'</h1><p class="lead">'+pretty(c.lead)+'</p>'+
    (c.i===0?'<div class="ref">'+links+'<a href="'+route("settings",3)+'">'+packages[lang][1]+' →</a></div>':'')+
    c.steps.map((s,i)=>'<section id="step-'+(i+1)+'"><div class="step"><span>'+number(i+1)+'</span><h2>'+escapeText(s.name)+'</h2></div>'+
      stepBody(s)+screen(s.img,s.name,i>0)+'</section>').join("")+
    '<div class="next"><a href="'+route(prev?.id)+'"><b>←</b>'+(prev?escapeText(prev.title):t[17])+'</a>'+
    (next?jump(next):'<a href="'+route()+'">'+t[17]+'<b>↑</b></a>')+'</div></article>'
}
function menu(open){
  nav.classList.toggle("open",open)
  $("menu").setAttribute("aria-expanded",String(open))
}
function dismiss(){ results.hidden=true; query.value=""; menu(false) }
function zoom(src,title){
  $("caption").textContent=title
  $("large").classList.remove("actual")
  $("large").alt=title
  $("large").src=src
  $("zoom").showModal()
}
async function render(){
  if($("zoom").open) $("zoom").close()
  const seq=++serial
  const [,candidate,id,step]=location.hash.split("/")
  lang=Object.hasOwn(dict,candidate)?candidate:"en"
  t=dict[lang]
  document.documentElement.lang=lang
  $("home").href=route()
  $("locale").value=lang
  $("locale").setAttribute("aria-label",t[16])
  $("menu").setAttribute("aria-label",t[19])
  $("close").setAttribute("aria-label",t[14])
  $("download").textContent=t[2]+" ↗"
  query.placeholder=t[1]; query.setAttribute("aria-label",t[1])
  dismiss()
  pages=null
  const list=await chapters(lang)
  if(seq!==serial) return
  pages=list
  if(query.value) search()
  const page=pages.find(c=>c.id===id)
  side(page)
  if(page) article(page); else landing()
  document.title=(page?page.title:t[0])+" · HibiScope"
  window.scrollTo(0,0)
  if(step && $("step-"+step)){
    const images=[...main.querySelectorAll("img")]
    images.forEach(img=>img.loading="eager")
    await Promise.allSettled(images.map(img=>img.decode()))
    if(seq===serial) $("step-"+step).scrollIntoView()
  }
}
function load(){
  render().catch(e=>{main.textContent="HibiScope · "+e.message;console.error(e)})
}
function search(){
  const word=query.value.trim().toLocaleLowerCase()
  results.hidden=!word || !pages
  if(!word || !pages) return
  const hits=[]
  for(const c of pages) {
    if(c.failed) continue
    const match=s=>s.toLocaleLowerCase().includes(word)
    if(match(c.title+" "+c.lead)) hits.push([c,0,c.title])
    c.steps.forEach((s,i)=>{if(match(s.name+" "+s.body)) hits.push([c,i+1,s.name])})
  }
  results.innerHTML=hits.map(([c,k,name])=>'<a href="'+route(c.id,k)+'"><small>'+number(c.i+1)+' · '+escapeText(c.title)+'</small>'+escapeText(name)+'</a>').join("")||'<p>'+t[13]+'</p>'
}
query.oninput=search
query.onkeydown=e=>{
  if(e.isComposing || e.keyCode===229) return
  if(!["Enter","ArrowDown"].includes(e.key) || results.hidden) return
  e.preventDefault()
  const first=results.querySelector("a")
  if(e.key==="Enter") first?.click(); else first?.focus()
}
document.addEventListener("keydown",e=>{
  if(e.isComposing || e.keyCode===229 || $("zoom").open) return
  if(e.key==="/"&&document.activeElement!==query&&!e.metaKey&&!e.ctrlKey){e.preventDefault();query.focus()}
  if(e.key==="Escape"){dismiss();query.blur()}
})
$("menu").onclick=()=>menu(!nav.classList.contains("open"))
$("locale").onchange=()=>{const [,,id,step]=location.hash.split("/");location.hash=route(id,step,$("locale").value)}
$("close").onclick=()=>$("zoom").close()
$("large").onclick=()=>$("large").classList.toggle("actual")
$("zoom").onclick=e=>{if(e.target===$("zoom"))$("zoom").close()}
$("zoom").onclose=()=>$("large").removeAttribute("src")
document.addEventListener("click",e=>{
  if(!e.target.closest("#lookup")||e.target.closest("#results a"))results.hidden=true
  if(!e.target.closest("#menu"))menu(false)
  const b=e.target.closest(".screen")
  if(b){const image=b.querySelector("img");zoom(image.src,image.alt)}
  const a=e.target.closest('a[href^="#/"]')
  if(a && a.hash===location.hash){e.preventDefault();load()}
})
window.addEventListener("hashchange",load)
load()
