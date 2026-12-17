// Keep dated fixtures on one local calendar day even if CI starts just before midnight.
// Time continues advancing for stopwatch, lease, timeout and storage tests. Explicit
// date arguments and the app's intentional withDay190 rollover checks stay untouched.
export function installTestClock(anchor) {
  const NativeDate=globalThis.Date;
  const offset=anchor-NativeDate.now();
  const now=()=>NativeDate.now()+offset;
  globalThis.Date=new Proxy(NativeDate,{
    apply(){return new NativeDate(now()).toString()},
    construct(target,args,newTarget){return Reflect.construct(target,args.length?args:[now()],newTarget)},
    get(target,key,receiver){return key==='now'?now:Reflect.get(target,key,receiver)}
  });
}
export function testNoon() {
  const date=new Date();
  date.setHours(12,0,0,0);
  return date.getTime();
}
