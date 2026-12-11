f=require('fs'),[a]=f.globSync('/input/*')
f.writeFileSync(a.replace(/in/g,'out'),`${f.readFileSync(a)}`.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))