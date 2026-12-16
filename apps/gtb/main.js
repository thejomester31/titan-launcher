const {app,BrowserWindow,shell,Menu,globalShortcut}=require('electron');const path=require('path');
app.whenReady().then(()=>{Menu.setApplicationMenu(null);const w=new BrowserWindow({width:1280,height:760,backgroundColor:'#000000',title:'Green Titan Battlegrounds',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true});
 w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:'deny'}});
 w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});
 w.loadFile(path.join(__dirname,'game.html'))});app.on('window-all-closed',()=>app.quit());
