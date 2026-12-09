const $ = id => document.getElementById(id);
let current = 'found';
const categories = [...new Set(posts.map(p => p.category))].sort();
const places = [...new Set(posts.map(p => p.place))].sort();
function fill(id, values) { values.forEach(value => { const option = document.createElement('option'); option.value = value; option.textContent = value; $(id).append(option); }); }
fill('category', categories); fill('place', places);
function render() {
 const query = $('search').value.trim().toLowerCase();
 const filtered = posts.filter(p => p.type === current && p.name.toLowerCase().includes(query) && (!$('category').value || p.category === $('category').value) && (!$('place').value || p.place === $('place').value)).sort ( (a,b) => b.time.localeCompare(a.time));
 $('items').replaceChildren(); $('count').textContent = `총 ${filtered.length}건`;
 if (!filtered.length) { $('items').textContent = '조건에 맞는 물건이 없어요'; return; }
 filtered.forEach(p => { const button=document.createElement('button'); button.type='button'; button.className='card'; const title=document.createElement('strong'); title.textContent=p.name; const badge=document.createElement('span'); badge.className='badge'; badge.textContent=p.status; const meta=document.createElement('span'); meta.className='meta'; meta.textContent=`${p.place} · ${p.time}`; button.append(title,badge,meta); button.addEventListener('click',()=>showDetail(p)); $('items').append(button); });
}
function showDetail(p) { $('listing').hidden=true; $('detail').hidden=false; const box=document.createElement('div'); box.className='detail-box'; const title=document.createElement('h2'); title.textContent=p.name; const dl=document.createElement('dl'); const rows=[['장소',p.place],['날짜·시간',p.time],...(p.type==='found'?[['보관처',p.storage]]:[['특징 설명',p.description || '설명 없음'],['사진','사진 없음']]),['상태',p.status]]; rows.forEach(([label,value])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;dl.append(dt,dd)});box.append(title,dl);$('detail-content').replaceChildren(box); }
['found','lost'].forEach(id=>$(id).addEventListener('click',()=>{current=id; $('found').classList.toggle('active',id==='found'); $('lost').classList.toggle('active',id==='lost');render()}));
['search','category','place'].forEach(id=>$(id).addEventListener('input',render));
$('back').addEventListener('click',()=>{$('detail').hidden=true;$('listing').hidden=false});render();
