export function update(x:number,rate:number) {
  const after=x-2*rate*x
  return {x,after,loss:x*x,next:after*after}
}
export const meanSquare=(m:number,b:number)=>((m+b-5)**2+(2*m+b-7)**2)/2
export function profit(fixed:number,price:number,unit:number,qty:number){
  const margin=price-unit
  const limit=margin>0 ? Math.ceil(fixed/margin) : null
  return {margin,limit,net:margin*qty-fixed}
}
export function battery(capacity:number,voltage:number,efficiency:number,watts:number) {
  const nominal=capacity/1000*voltage
  const usable=nominal*efficiency/100
  return {nominal,usable,hours:usable/watts}
}
export const languageModel={
  '清晨的': [['风',.6],['雨',.4]],
  '清晨的风': [['很轻',.45],['吹进了窗',.55]],
  '清晨的雨': [['停了',.7],['还在下',.3]]
} as const
export function step(context:string,number:number){
  const choices=languageModel[context as keyof typeof languageModel]
  if(!choices||number<0||number>=1)return
  const token=choices[number<choices[0][1]?0:1][0]
  return {choices,token,next:context+token}
}
export function brightness(color:string) {
  const [r,g,b]=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255)
    .map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
  return .2126*r+.7152*g+.0722*b
}
export function contrast(color:string,ground:string) {
  const a=brightness(color),b=brightness(ground)
  return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
}
