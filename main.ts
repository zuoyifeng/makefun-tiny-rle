f=require('fs'),[n]=f.readdirSync('/input')
f.writeFileSync('/output/'+n.slice(0,-3)+'.out',(f.readFileSync('/input/'+n)+'').replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))
