import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Monitor, Moon, Sun, WifiOff } from 'lucide-react';

const themes = {system:['跟随系统',Monitor],light:['浅色',Sun],dark:['深色',Moon]};

export function Appearance() {
  const [mode,setMode] = useState(document.documentElement.dataset.mode);
  const [online,setOnline] = useState(navigator.onLine);
  useLayoutEffect(()=>{
    const system = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = mode==='system' ? system.matches : mode==='dark';
      document.documentElement.dataset.mode = mode;
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.querySelector('meta[name="theme-color"]').content = dark ? '#11161d' : '#f9fafb';
    };
    apply();
    system.addEventListener('change',apply);
    return ()=>system.removeEventListener('change',apply);
  },[mode]);
  useEffect(()=>{
    const refresh = ()=>setOnline(navigator.onLine);
    window.addEventListener('online',refresh);
    window.addEventListener('offline',refresh);
    return ()=>{
      window.removeEventListener('online',refresh);
      window.removeEventListener('offline',refresh);
    };
  },[]);
  const [label,Icon] = themes[mode];
  return <>
    {!online && <span className="offline" role="status"><WifiOff size={15}/>离线</span>}
    <label className="theme" title={'外观 · '+label}>
      <Icon size={18}/>
      <select aria-label="外观" value={mode} onChange={e=>{
        setMode(e.target.value);
        try { localStorage.setItem('aomori-theme',e.target.value); } catch {}
      }}>
        {Object.entries(themes).map(([key,[name]])=><option key={key} value={key}>{name}</option>)}
      </select>
    </label>
  </>;
}
