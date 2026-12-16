const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('TL',{
 info:()=>ipcRenderer.invoke('info'),manifest:()=>ipcRenderer.invoke('manifest'),
 install:g=>ipcRenderer.invoke('install',g),play:id=>ipcRenderer.invoke('play',id),uninstall:id=>ipcRenderer.invoke('uninstall',id),
 open:u=>ipcRenderer.invoke('open',u),onProgress:cb=>ipcRenderer.on('progress',(e,d)=>cb(d))});
