import{readFileSync as r}from'fs';console.log((r(0)+'').trim().split(/\s+/).slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join(`
`))
