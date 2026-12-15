import {createInterface} from 'node:readline/promises';
import {randomBytes,scryptSync} from 'node:crypto';
const rl=createInterface({input:process.stdin,output:process.stdout});
const p=await rl.question('Ingresá la contraseña deseada (se verá mientras escribís en esta terminal local): ');rl.close();if(p.length<12){console.error('Usá al menos 12 caracteres.');process.exit(1)}const salt=randomBytes(24).toString('hex');console.log('PASSWORD_HASH='+salt+':'+scryptSync(p,salt,64).toString('hex'));console.log('SESSION_SECRET='+randomBytes(48).toString('hex'));console.log('Copiá estos valores en Netlify. No los publiques ni los envíes por chat.');
