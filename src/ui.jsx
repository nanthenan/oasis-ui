import React from 'react'
export function Choice({label,options,value,onChange}){
  return <div className="choice" role="group" aria-label={label}>{options.map(([key,text])=>
    <button key={key} aria-pressed={key===value} onClick={()=>onChange(key)}>{text}</button>)}</div>
}
export function Action({children,...props}){
  return <button className="primary" {...props}>{children}</button>
}
export function Progress({total,done}){
  return <div className="progress"><span>{done} de {total} concluídas</span>
    <progress aria-label="Tarefas concluídas" max={total||1} value={done}/></div>
}
