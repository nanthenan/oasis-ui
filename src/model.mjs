export function toggle(items,id){
  return items.map(t=>t.id===id?{...t,done:!t.done}:t)
}
export function current(items,id){
  return items.find(t=>!t.done && t.id===id) ?? items.find(t=>!t.done)
}
export const remaining=(end,now)=>Math.max(0,Math.ceil((end-now)/1000))
export const clock=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
