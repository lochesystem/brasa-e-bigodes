import assert from 'node:assert/strict'
import {enterStory} from './story-orientation.js'
const log=[]
const el={setAttribute(k){log.push(k)}}
const mobile={navigator:{userAgent:'iPhone'}}
const screen={orientation:{lock(m){log.push(m)},unlock(){log.push('release')}}}
const check=(...expected)=>assert.deepEqual(log.splice(0),expected)
const tag='data-handheld'
enterStory(el,{screen,navigator:{userAgent:'Linux x86_64'}})()
check()
const leave=enterStory(el,{BrasaScene:{landscape(v){log.push(v)}}})
leave();leave()
check(tag,true,false)
enterStory(el,mobile)()
check(tag)
const web={...mobile,screen}
const close=enterStory(el,web)
await Promise.resolve()
close();close()
check(tag,'landscape','release')
screen.orientation.lock=()=>Promise.reject(Error('denied'))
const denied=enterStory(el,web)
await Promise.resolve()
denied()
check(tag)
let resolve
screen.orientation.lock=()=>new Promise(r=>{resolve=r})
enterStory(el,web)()
resolve()
await Promise.resolve()
check(tag,'release','release')
enterStory(el,web)()
const old=resolve
const next=enterStory(el,web)
old()
await Promise.resolve()
check(tag,'release',tag)
resolve()
await Promise.resolve()
next()
check('release')
console.log('Orientation: desktop, Android, web, fallback, late locks OK')
