const {app,BrowserWindow,shell,Menu}=require('electron');const path=require('path');
const URL='https://claude.ai/artifact/5PpeotYG7DGzNqAwPjpQNP';
app.whenReady().then(()=>{Menu.setApplicationMenu(null);const w=new BrowserWindow({width:1280,height:760,backgroundColor:'#07140d',title:'The Green Titan',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true});
 w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});
 w.webContents.on('did-fail-load',()=>{w.loadURL('data:text/html,'+encodeURIComponent('<body style="background:#07140d;color:#effbe8;font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center"><h1 style="color:#7dff3a">The Green Titan</h1><p>The Green Titan needs an internet connection. Connect and reopen the game.</p></div></body>'))});
 w.loadURL(URL)});app.on('window-all-closed',()=>app.quit());
