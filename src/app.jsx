import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Action,Choice,Progress} from './ui'
import {toggle,current,remaining,clock} from './model.mjs'

const examples=['Separar referências de iluminação','Modelar a base do cenário','Testar materiais na Unity'].map((name,id)=>({name,id,done:false}))
const key='oasis.focuscanvas.v1'
function initial(){
  try{return JSON.parse(localStorage.getItem(key))??examples}catch{return examples}
}
function Landscape(){
 return <svg aria-hidden="true" className="land" viewBox="0 0 600 360" preserveAspectRatio="xMaxYMax meet">
  <defs><linearGradient id="sky"><stop stopColor="#e9eedc"/><stop offset="1" stopColor="#f6dbac"/></linearGradient>
  <linearGradient id="fade"><stop stopColor="white" stopOpacity="0"/><stop offset=".42" stopColor="white"/></linearGradient>
  <mask id="mask"><rect width="600" height="360" fill="url(#fade)"/></mask>
  <path id="pine" d="M0 0l-8 24 4-1-10 21 7-2-13 23 17-3v10h6V62l17 3L7 42l7 2L4 23l4 1Z"/></defs>
  <g mask="url(#mask)"><path fill="url(#sky)" d="M0 0h600v360H0z"/>
  <circle cx="385" cy="111" r="59" fill="#f5a55d"/>
  <path d="M0 240L130 157 190 184 296 121 367 171 474 95 523 136 600 83V360H0Z" fill="#b4c7ad"/>
  <path d="M0 277Q130 122 254 178T419 203Q480 189 600 120V360H0Z" fill="#729e88"/>
  <path fill="#accdc0" d="M0 224h600v136H0z"/>
  <path d="M600 161Q513 174 456 211L369 238H600Z" fill="#397969"/>
  <path d="M140 251h180m6 0h39m-83 18h138m-223 16h153" stroke="#e6efda" strokeWidth="3" strokeLinecap="round"/>
  <path d="M0 360V217Q145 193 261 289L445 360Z" fill="#568673"/>
  <path d="M600 239Q547 257 418 295T240 360H600Z" fill="#204f46"/>
  {[...Array(18)].map((_,i)=><use key={i} href="#pine" fill="#204f46" transform={`translate(${422+i*11},${301-i*3.1}) scale(${.48+(i%5)*.14+i*.034}) translate(0,-68)`}/>)}
  <path d="M245 79q10-3 16 6 5-11 15-11m-3-18q7-1 11 5 3-8 10-8" fill="none" stroke="#30574c" strokeWidth="2.5" strokeLinecap="round"/>
  </g></svg>
}
function Timer(){
 const [seconds,set]=useState(1500),[end,start]=useState(null)
 useEffect(()=>{
  if(!end)return
  const tick=()=>{const left=remaining(end,Date.now());set(left);if(!left)start(null)}
  const interval=setInterval(tick,250)
  return ()=>clearInterval(interval)
 },[end])
 return <><div className="time" role="timer">{clock(seconds)}</div>
 <div className="buttons"><Action onClick={()=>{if(end){set(remaining(end,Date.now()));start(null)}else{set(seconds||1500);start(Date.now()+(seconds||1500)*1000)}}}>
 {end?'Ⅱ  Pausar':seconds===1500?'▶  Iniciar foco':seconds?'▶  Retomar':'▶  Novo ciclo'}</Action>
 <button className="reset" aria-label="Reiniciar cronômetro" title="Reiniciar" onClick={()=>{set(1500);start(null)}}>↺</button></div>
 <span role="status">{seconds===0?'Ciclo concluído. Hora de uma pausa.':''}</span></>
}
function App(){
 const [items,save]=useState(initial),[id,choose]=useState(null),[solo,mode]=useState(false)
 const [plain,quiet]=useState(false),[warning,warn]=useState(false)
 const dialog=useRef(),input=useRef()
 const task=current(items,id)
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(items))}catch{warn(true)}},[items])
 const [editing,setEditing]=useState(null)
 function open(t){setEditing(t?.id??null);input.current.value=t?.name??'';dialog.current.showModal()}
 function finish(t){save(toggle(items,t.id));choose(null)}
 return <main className={plain?'plain':''}>
 <header><strong><svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true">{[0,45,90,135].map(a=><ellipse key={a} cx="18" cy="18" rx="7" ry="16" transform={'rotate('+a+' 18 18)'} fill="none" stroke="currentColor" strokeWidth="1.8"/>)}</svg>FocusCanvas</strong>
 <button aria-pressed={plain} onClick={()=>quiet(!plain)}><span className="switch"/> Menos estímulos</button></header>
 <div className="heading"><h1>Meu espaço</h1><Choice label="Visualização" options={[[false,'Visão geral'],[true,'Só uma tarefa']]} value={solo} onChange={mode}/></div>
 <section aria-label="Foco atual">{!plain&&<Landscape/>}
 <article><small>{task?'EM FOCO':'SEU ESPAÇO'}</small>
 <h2 aria-live="polite">{task?.name??(items.length?'Tudo concluído!':'Por onde começar?')}</h2>
 {task?<><Timer key={task.id}/><button className="finish" onClick={()=>finish(task)}>✓ &nbsp; Concluir tarefa</button></>:<Action onClick={()=>open()}>＋ Nova tarefa</Action>}</article></section>
 {!solo&&<><div className="row"><h3>Minhas tarefas</h3><Progress total={items.length} done={items.filter(t=>t.done).length}/></div>
 <ul>{items.map(t=><li key={t.id} className={t.done?'done':task===t?'selected':''}>
 <input type="checkbox" checked={t.done} aria-label={'Concluir '+t.name} onChange={()=>{save(toggle(items,t.id));if(task===t)choose(null)}}/>
 <button className="name" disabled={t.done} onClick={()=>choose(t.id)}>{t.name}</button>
 {task===t&&<b>Em foco</b>}<button aria-label={'Editar '+t.name} onClick={()=>open(t)}>Editar</button>
 </li>)}</ul><button className="add" onClick={()=>open()}>＋ Adicionar tarefa</button></>}
 {warning&&<p role="alert">Armazenamento indisponível. As alterações duram apenas nesta aba.</p>}
 <footer>Oasis UI · Protótipo local</footer>
 <dialog ref={dialog} aria-labelledby="title"><form onSubmit={e=>{e.preventDefault();const name=input.current.value.trim();if(!name)return
 save(editing===null?[...items,{id:Date.now(),name,done:false}]:items.map(t=>t.id===editing?{...t,name}:t));dialog.current.close()}}>
 <h3 id="title">{editing===null?'Nova tarefa':'Editar tarefa'}</h3>
 <label>Nome da tarefa<input ref={input} autoFocus required maxLength={90} pattern=".*\\S.*"/></label>
 <div className="buttons">{editing!==null&&<button type="button" onClick={()=>{save(items.filter(t=>t.id!==editing));dialog.current.close()}}>Excluir</button>}
 <button type="button" onClick={()=>dialog.current.close()}>Cancelar</button><Action>Salvar</Action></div></form></dialog>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)
