// Titan Launcher (desktop) — downloads the right game build for Windows or Mac from GitHub Releases
// and checks manifest.json on GitHub for updates every time it opens.
const {app,BrowserWindow,shell,Menu,ipcMain,net}=require('electron');
const path=require('path'),fs=require('fs'),{spawn,execFile}=require('child_process');
const REPO='thejomester31/titan-launcher';
const MANIFEST_URL=`https://raw.githubusercontent.com/${REPO}/main/manifest.json`;
const LAUNCHER_VERSION=require('./package.json').version;
const GAMES_DIR=()=>path.join(app.getPath('userData'),'games');
const INSTALLED=()=>path.join(app.getPath('userData'),'installed.json');
const plat=()=>process.platform==='darwin'?(process.arch==='arm64'?'mac-arm64':'mac-x64'):'windows';
function readJSON(p,d){try{return JSON.parse(fs.readFileSync(p,'utf8'))}catch(e){return d}}
function writeJSON(p,v){fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,JSON.stringify(v,null,2))}
let win;
function create(){Menu.setApplicationMenu(null);
 win=new BrowserWindow({width:1280,height:780,minWidth:900,minHeight:600,backgroundColor:'#06090b',title:'Titan Launcher',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,
  webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false}});
 win.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:'deny'}});
 win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('file:')){e.preventDefault();shell.openExternal(url)}});
 win.loadFile(path.join(__dirname,'index.html'))}
app.whenReady().then(create);app.on('window-all-closed',()=>app.quit());

ipcMain.handle('info',()=>({platform:plat(),version:LAUNCHER_VERSION,installed:readJSON(INSTALLED(),{})}));
ipcMain.handle('manifest',async()=>{const local=readJSON(path.join(__dirname,'manifest.json'),null);
 try{const r=await net.fetch(MANIFEST_URL+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const m=await r.json();return {m,online:true}}catch(e){return {m:local,online:false}}});
function download(url,dest,onProg){return new Promise((res,rej)=>{const req=net.request({url,redirect:'follow'});
 req.on('response',r=>{if(r.statusCode>=400){rej(new Error('Download failed ('+r.statusCode+')'));return}const total=+r.headers['content-length']||0;let got=0;const f=fs.createWriteStream(dest);
  r.on('data',c=>{got+=c.length;f.write(c);onProg(total?got/total:0,got)});r.on('end',()=>f.end(()=>res()));r.on('error',rej)});req.on('error',rej);req.end()})}
function unzip(zip,dir){return new Promise((res,rej)=>{fs.mkdirSync(dir,{recursive:true});
 const done=(e)=>e?rej(e):res();
 if(process.platform==='win32')execFile('powershell.exe',['-NoProfile','-NonInteractive','-Command',`Expand-Archive -LiteralPath '${zip.replace(/'/g,"''")}' -DestinationPath '${dir.replace(/'/g,"''")}' -Force`],done);
 else execFile('/usr/bin/ditto',['-x','-k',zip,dir],(e)=>{if(e)return rej(e);execFile('/usr/bin/xattr',['-cr',dir],()=>res())})})}
ipcMain.handle('install',async(ev,g)=>{const d=g.downloads[plat()];if(!d)throw new Error('This game is not available for your computer yet.');
 const dir=path.join(GAMES_DIR(),g.id);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(GAMES_DIR(),{recursive:true});
 const zip=path.join(GAMES_DIR(),g.id+'.zip');
 await download(d.url,zip,(p,got)=>ev.sender.send('progress',{id:g.id,p,got}));
 ev.sender.send('progress',{id:g.id,p:1,stage:'unpack'});await unzip(zip,dir);fs.rmSync(zip,{force:true});
 const inst=readJSON(INSTALLED(),{});inst[g.id]={version:g.version,run:path.join(dir,d.run)};writeJSON(INSTALLED(),inst);return inst});
ipcMain.handle('play',(ev,id)=>{const i=readJSON(INSTALLED(),{})[id];if(!i||!fs.existsSync(i.run))throw new Error('Game files are missing. Press Install again.');
 if(process.platform==='darwin')spawn('/usr/bin/open',[i.run],{detached:true,stdio:'ignore'}).unref();
 else spawn(i.run,[],{detached:true,stdio:'ignore',cwd:path.dirname(i.run)}).unref();return true});
ipcMain.handle('uninstall',(ev,id)=>{fs.rmSync(path.join(GAMES_DIR(),id),{recursive:true,force:true});const inst=readJSON(INSTALLED(),{});delete inst[id];writeJSON(INSTALLED(),inst);return inst});
ipcMain.handle('open',(ev,url)=>shell.openExternal(url));
