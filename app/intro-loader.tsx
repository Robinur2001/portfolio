"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const LoadingContext=createContext<(complete:()=>void)=>void>(complete=>complete());
export function useIntroLoader(){return useContext(LoadingContext);}

export default function IntroLoader({children}:{children:ReactNode}) {
  const [loading,setLoading]=useState(true);
  const [sequence,setSequence]=useState(0);
  const timer=useRef<number | undefined>(undefined);
  useEffect(()=>{timer.current=window.setTimeout(()=>setLoading(false),1000);return ()=>window.clearTimeout(timer.current);},[]);
  const startLoading=(complete:()=>void)=>{
    window.clearTimeout(timer.current);
    setSequence(s=>s+1);setLoading(true);
    timer.current=window.setTimeout(()=>{complete();setLoading(false);},1000);
  };
  return <LoadingContext.Provider value={startLoading}><div inert={loading} aria-hidden={loading || undefined}>{children}</div>{loading && <div key={sequence} className="intro-loader" role="status" aria-label="Loading portfolio / Caricamento portfolio"><div className="intro-mark"><svg viewBox="0 0 144 144" aria-hidden="true"><circle className="intro-ring-track" cx="72" cy="72" r="65"/><circle className="intro-ring-progress" cx="72" cy="72" r="65" pathLength="100"/></svg><span aria-hidden="true">RE<span>.</span></span></div></div>}</LoadingContext.Provider>;
}
