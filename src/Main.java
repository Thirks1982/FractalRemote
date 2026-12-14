package studio.remote.fm3;
import android.app.*;
import android.os.*;
import android.webkit.*;
import android.bluetooth.*;
import android.bluetooth.le.*;
import android.media.midi.*;
import java.util.*;
import java.io.*;
import org.json.JSONObject;

public class Main extends Activity {
 WebView web;
 MidiManager mm;
 Handler ui = new Handler(Looper.getMainLooper());
 MidiDevice target, source;
 MidiInputPort out;
 MidiOutputPort in,feedback;
 int generation;
 BluetoothLeScanner scanner;
 ScanCallback scan;
 public void onCreate(Bundle b){
  super.onCreate(b);
  getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  mm=getSystemService(MidiManager.class);
  web=new WebView(this);
  web.setBackgroundColor(0xff101114);
  android.widget.FrameLayout frame=new android.widget.FrameLayout(this);
  frame.addView(web);
  frame.setOnApplyWindowInsetsListener((v,i)->{
   v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
   return i;
  });
  web.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
  });
  // Allow the local channel-scan confirmation before any channel changes.
  web.setWebChromeClient(new WebChromeClient());
  web.getSettings().setBlockNetworkLoads(true);
  web.getSettings().setJavaScriptEnabled(true);
  web.getSettings().setDomStorageEnabled(true);
  web.getSettings().setAllowContentAccess(false);
  web.addJavascriptInterface(this,"Rig");
  setContentView(frame);
  web.loadUrl("file:///android_asset/index.html");
 }
 void js(String s){if(!isDestroyed())web.evaluateJavascript(s,null);}
 void status(String s){js("notice("+JSONObject.quote(s)+")");}
 private static final int PICK_ART=800;
 private int picking=-1;
 @JavascriptInterface public void updates(){ui.post(()->Updates.show(this));}
 @JavascriptInterface public void copyPrompt(String prompt){copyText(prompt,false);}
 @JavascriptInterface public void copyDiagnostics(String log){copyText(log,true);}
 private void copyText(String prompt,boolean log){
  String callback=log?"logCopied":"copyResult";
  ui.post(()->{
   try{
    getSystemService(android.content.ClipboardManager.class).setPrimaryClip(
     android.content.ClipData.newPlainText(log?"MIDI diagnostics":"Gear prompt",prompt));
    js(callback+"(true)");
   }catch(RuntimeException e){js(callback+"(false)");}
  });
 }
 @JavascriptInterface public void pickArt(int token){
  ui.post(()->{
   if(picking!=-1){js("picked("+token+",null)");return;}
   picking=token;
   android.content.Intent intent=new android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT);
   intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
   intent.setType("image/*");
   intent.putExtra(android.content.Intent.EXTRA_MIME_TYPES,new String[]{"image/png","image/jpeg","image/webp"});
   try{startActivityForResult(intent,PICK_ART);}
   catch(RuntimeException e){picking=-1;js("picked("+token+",null)");}
  });
 }
 @JavascriptInterface public void pickPreset(){
  ui.post(()->{
   android.content.Intent intent=new android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT);
   intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
   intent.setType("*/*");
   try{startActivityForResult(intent,801);}
   catch(RuntimeException ex){status("File picker unavailable");}
  });
 }
 private void loadPreset(android.net.Uri uri){
  try{
   if(uri==null||!"content".equals(uri.getScheme()))throw new IOException();
   try(InputStream stream=getContentResolver().openInputStream(uri)){
    byte[] part=new byte[49152];
    int total=0,n;
    ui.post(()->js("presetParts=[]"));
    while((n=stream.read(part))>0){
     total+=n;
     if(total>16*1024*1024)throw new IOException();
     String encoded=android.util.Base64.encodeToString(part,0,n,android.util.Base64.NO_WRAP);
     ui.post(()->js("presetParts.push(atob('"+encoded+"'))"));
    }
    ui.post(()->js("finishFile()"));
   }
  }catch(Exception ex){ui.post(()->js("presetParts=[];fileError('Cannot read file. Select an FM3 .syx file up to 16 MB.')"));}
 }
 @Override protected void onActivityResult(int request,int result,android.content.Intent data){
  super.onActivityResult(request,result,data);
  if(request==801){
   if(result==RESULT_OK&&data!=null)new Thread(()->loadPreset(data.getData())).start();
   return;
  }
  if(request!=PICK_ART||picking<0)return;
  final int token=picking;
  picking=-1;
  if(result!=RESULT_OK||data==null){js("picked("+token+",'')");return;}
  new Thread(()->{
   try{
    String encoded=GearImage.read(getContentResolver(),data.getData());
    // Bound the size of each bridge call, including on older WebViews.
    for(int i=0;i<encoded.length();i+=131072){
     String part=encoded.substring(i,Math.min(i+131072,encoded.length()));
     ui.post(()->js("artChunk("+token+",'"+part+"')"));
    }
    ui.post(()->js("picked("+token+")"));
   }catch(IOException|RuntimeException e){ui.post(()->js("picked("+token+",null)"));}
  },"GearImage").start();
 }
 @JavascriptInterface public void choose(boolean output,boolean ble){
  ui.post(()->{
   if(mm==null){status("Android MIDI unavailable");return;}
   if(ble){bluetooth(output,true);return;}
   MidiDeviceInfo[] devices=mm.getDevices();
   ArrayList<MidiDeviceInfo> ports=new ArrayList<>();
   ArrayList<String> labels=new ArrayList<>();
   for(MidiDeviceInfo d:devices)if((output?d.getInputPortCount():d.getOutputPortCount())>0){
    ports.add(d);labels.add(d.getProperties().getString(MidiDeviceInfo.PROPERTY_NAME,"MIDI "+d.getId()));
   }
   if(ports.isEmpty()){status("No MIDI ports found. Attach USB MIDI or scan BLE.");return;}
   int g=generation;
   new AlertDialog.Builder(this).setTitle(output?"FM3 destination":"Controller input").setItems(labels.toArray(new String[0]),
    (dialog,i)->mm.openDevice(ports.get(i),d->attach(d,output,g,labels.get(i)),ui)).show();
  });
 }
 final ScanPolicy policy=new ScanPolicy();
 final ParcelUuid midiService=ParcelUuid.fromString("03b80e5a-ede8-4b33-a751-6ce34ec4c700");
 final Map<BluetoothDevice,String> seen=new LinkedHashMap<>();
 Runnable deadline;
 AlertDialog picker;
 boolean pendingOutput,pendingScan;
 int openAttempt;
 @JavascriptInterface public void knownDevices(boolean output){
  ui.post(()->bluetooth(output,false));
 }
 void bluetooth(boolean output,boolean search){
  if(isFinishing()||isDestroyed())return;
  if(mm==null){status("Android MIDI unavailable");return;}
  String[] perm=Build.VERSION.SDK_INT>=31?
    (search?new String[]{"android.permission.BLUETOOTH_CONNECT","android.permission.BLUETOOTH_SCAN"}:
     new String[]{"android.permission.BLUETOOTH_CONNECT"}):
    (search?new String[]{"android.permission.ACCESS_FINE_LOCATION"}:new String[0]);
  for(String p:perm)if(checkSelfPermission(p)!=0){
   pendingOutput=output;pendingScan=search;
   requestPermissions(perm,21);return;
  }
  stopScan();
  if(picker!=null)picker.dismiss();
  try{
   BluetoothManager manager=getSystemService(BluetoothManager.class);
   BluetoothAdapter adapter=manager==null?null:manager.getAdapter();
   if(adapter==null||!adapter.isEnabled()){status("Turn on Bluetooth first");return;}
   if(!search){showKnown(manager,adapter,output);return;}
   long delay=policy.waitMs(SystemClock.elapsedRealtime());
   if(delay>0){scanError(output,"Scan paused","");return;}
   scanner=adapter.getBluetoothLeScanner();
   if(scanner==null){status("Bluetooth is starting. Try again shortly.");return;}
   beginScan(output);
  }catch(RuntimeException ex){
   stopScan();
   if(picker!=null)picker.dismiss();
   scanError(output,"Bluetooth unavailable",ex.getClass().getSimpleName()+". Check Nearby devices permission and Bluetooth.");
  }
 }
 public void onRequestPermissionsResult(int id,String[] names,int[] results){
  super.onRequestPermissionsResult(id,names,results);
  if(id!=21)return;
  for(int r:results)if(r!=0){
   status(Build.VERSION.SDK_INT>=31?"Allow Nearby devices in Android app permissions":"Allow location for BLE discovery");return;
  }
  if(results.length>0)bluetooth(pendingOutput,pendingScan);
 }
 void scanError(boolean output,String title,String reason){
  if(isDestroyed()||isFinishing())return;
  long wait=policy.waitMs(SystemClock.elapsedRealtime());
  String pause=wait>0?"Wait "+((wait+999)/1000)+" seconds before scanning again. ":"";
  picker=new AlertDialog.Builder(this).setTitle(title)
   .setMessage((reason+" "+pause+"Try a known device without scanning, or use USB / MIDI with the receiver.").trim())
   .setPositiveButton("Known devices",(d,i)->bluetooth(output,false))
   .setNegativeButton("Close",null).show();
 }
 String deviceName(BluetoothDevice device){
  String name=device.getName();
  return name==null||name.trim().isEmpty()?device.getAddress():name;
 }
 void showKnown(BluetoothManager manager,BluetoothAdapter adapter,boolean output){
  Map<BluetoothDevice,String> options=new LinkedHashMap<>();
  for(BluetoothDevice dev:adapter.getBondedDevices())
   if(dev.getType()!=BluetoothDevice.DEVICE_TYPE_CLASSIC)options.put(dev,"Paired");
  for(BluetoothDevice dev:seen.keySet())options.put(dev,"Seen this session");
  for(BluetoothDevice dev:manager.getConnectedDevices(BluetoothProfile.GATT))options.put(dev,"Connected");
  if(options.isEmpty()){
   picker=new AlertDialog.Builder(this).setTitle("No known BLE devices")
    .setMessage("Some MIDI adapters never pair in Android settings. Try Scan BLE after restarting Bluetooth, or use USB / MIDI with the receiver.")
    .setNegativeButton("Close",null).show();return;
  }
  List<BluetoothDevice> devices=new ArrayList<>(options.keySet());
  String[] names=new String[devices.size()];
  for(int j=0;j<devices.size();j++){
   BluetoothDevice dev=devices.get(j);
   names[j]=seen.getOrDefault(dev,deviceName(dev))+" · "+options.get(dev);
  }
  picker=new AlertDialog.Builder(this).setTitle(output?"Choose FM3 adapter · BLE":"Choose controller · BLE")
   .setItems(names,(d,i)->openBle(devices.get(i),output,names[i])).setNegativeButton("Close",null).show();
 }
 void openBle(BluetoothDevice dev,boolean output,String name){
  stopScan();
  int g=generation,attempt=++openAttempt;
  AlertDialog connecting=new AlertDialog.Builder(this).setTitle("Opening MIDI port")
   .setMessage(name).setNegativeButton("Cancel",null).show();
  picker=connecting;
  Runnable timeout=()->{
   if(connecting.isShowing()){
    connecting.dismiss();
    status("MIDI timed out. Check MIDI mode and other connections.");
   }
  };
  connecting.setOnDismissListener(d->ui.removeCallbacks(timeout));
  ui.postDelayed(timeout,20000);
  try{
   mm.openBluetoothDevice(dev,d->{
    if(isDestroyed()||attempt!=openAttempt||!connecting.isShowing()||g!=generation){close(d);return;}
    connecting.dismiss();
    if(d==null){status("No MIDI port. Check BLE MIDI mode and disconnect other hosts.");return;}
    attach(d,output,g,name);
   },ui);
  }catch(RuntimeException ex){connecting.dismiss();status("MIDI open failed · "+ex.getClass().getSimpleName());}
 }
 void beginScan(boolean output){
  ArrayList<BluetoothDevice> found=new ArrayList<>();
  android.widget.ArrayAdapter<String> list=new android.widget.ArrayAdapter<>(this,android.R.layout.simple_list_item_1);
  AlertDialog dlg=new AlertDialog.Builder(this).setTitle(output?"Finding FM3 adapters…":"Finding controllers…")
   .setAdapter(list,(d,i)->openBle(found.get(i),output,list.getItem(i)))
   .setNeutralButton("Known devices",(d,i)->bluetooth(output,false)).setNegativeButton("Close",null).show();
  picker=dlg;
  ScanCallback callback=new ScanCallback(){
   public void onScanResult(int type,ScanResult r){
    if(scan!=this||!dlg.isShowing())return;
    BluetoothDevice dev=r.getDevice();
    if(found.contains(dev))return;
    ScanRecord record=r.getScanRecord();
    boolean midi=record!=null&&record.getServiceUuids()!=null&&record.getServiceUuids().contains(midiService);
    String name=record==null?null:record.getDeviceName();
    try{if(name==null)name=deviceName(dev);}catch(SecurityException ex){return;}
    String lower=name.toLowerCase(Locale.ROOT);
    boolean candidate=lower.matches(".*(midi|m-vave|mvave|chocolate|graviton|cuvave|cube.?suite|bt.?s[0-9]).*");
    if(!midi&&!candidate)return;
    seen.put(dev,name);
    found.add(dev);list.add(name+(midi?" · BLE MIDI":" · Check MIDI mode"));
   }
   public void onScanFailed(int code){
    if(scan!=this)return;
    policy.fail(code,SystemClock.elapsedRealtime());
    stopScan();dlg.dismiss();
    scanError(output,"Bluetooth scan error "+code,ScanPolicy.reason(code));
   }
  };
  scan=callback;
  dlg.setOnDismissListener(d->{if(scan==callback)stopScan();});
  deadline=()->{
   if(scan!=callback||!dlg.isShowing())return;
   stopScan();dlg.setTitle(found.isEmpty()?"No MIDI devices found":"Select MIDI device");
  };
  policy.start(SystemClock.elapsedRealtime());
  ui.postDelayed(deadline,12000);
  // Filter on the phone to include MIDI adapters with incomplete advertising data.
  scanner.startScan(callback);
 }
 void stopScan(){
  if(deadline!=null){ui.removeCallbacks(deadline);deadline=null;}
  ScanCallback old=scan;
  scan=null;
  if(old!=null)try{scanner.stopScan(old);}catch(RuntimeException ignored){}
 }
 public void onStop(){
  if(scan!=null&&picker!=null)picker.dismiss();
  stopScan();
  super.onStop();
 }
 void close(Closeable c){if(c!=null)try{c.close();}catch(IOException ignored){}}
 void attach(MidiDevice d,boolean output,int g,String name){
  if(g!=generation||isDestroyed()){close(d);return;}
  if(d==null){status("MIDI open failed");return;}
  if(output){
   MidiInputPort port=d.openInputPort(0);
   if(port==null){close(d);status("Output unavailable or busy");return;}
   close(out);close(target);target=d;out=port;
   close(feedback);
   feedback=null;
   if(d.getInfo().getOutputPortCount()>0){
    MidiOutputPort portBack=d.openOutputPort(0);
    feedback=portBack;
    if(portBack!=null)portBack.connect(new MidiReceiver(){
     final Remote remote=new Remote((fn,data)->ui.post(()->{
      if(feedback==portBack)js("packet("+fn+","+Arrays.toString(data)+")");
     }));
     final Tuner decoder=new Tuner((note,string,fine)->ui.post(()->{
      if(feedback==portBack)js("report("+note+","+string+","+fine+")");
     }));
     public void onSend(byte[] bytes,int off,int count,long time){remote.feed(bytes,off,count);decoder.read(bytes,off,count);}
    });
   }

  }else{
   MidiOutputPort port=d.openOutputPort(0);
   if(port==null){close(d);status("Input unavailable");return;}
   close(in);close(source);source=d;in=port;
   in.connect(new MidiReceiver(){
    int state,first=-1;
    public void onSend(byte[] bytes,int off,int count,long time){
     for(int j=off;j<off+count;j++){
      int v=bytes[j]&255;
      if(v>=248)continue;
      if(v>=128){state=v;first=-1;continue;}
      if((state>>4)==12)event(state,v,127);
      else if((state>>4)==11){
       if(first<0)first=v;else{event(state,first,v);first=-1;}
      }
     }
    }
    void event(int s,int n,int v){ui.post(()->{if(in==port)js("receive("+s+","+n+","+v+")");});}
   });
  }
  js("connected("+output+","+JSONObject.quote(name)+","+(feedback!=null)+")");
 }
 @JavascriptInterface public void send(int status,int a,int b){
  ui.post(()->{
   if(out==null||a<0||a>127||b<0||b>127||status<176||status>207)return;
   try{
    out.send(new byte[]{(byte)status,(byte)a,(byte)b},0,status>=192?2:3);
    js("wrote("+status+","+a+","+b+")");
   }
   catch(IOException e){reset();js("disconnected()");}
  });
 }
 void reset(){generation++;if(requested)setTuner(false);close(feedback);feedback=null;close(out);close(in);close(target);close(source);out=null;in=null;target=null;source=null;}
 @JavascriptInterface public void disconnect(){ui.post(this::reset);}
 @JavascriptInterface public void recallPreset(int slot){
  byte[] message=Remote.recall(slot);
  if(message==null)return;
  ui.post(()->{
   if(out==null||feedback==null){status("Reconnect the FM3 MIDI ports");return;}
   try{
    out.send(message,0,message.length);
    js("wrote(0,39,"+slot+")");
   }catch(IOException e){reset();js("disconnected()");}
  });
 }
 @JavascriptInterface public void query(int fn,int block,int value){
  byte[] frame=Remote.request(fn,block,value);
  if(frame==null)return;
  ui.post(()->{
   if(out==null||feedback==null)return;
   try{
    out.send(frame,0,frame.length);
    if(fn>=12&&fn<=14)js("wrote(0,"+fn+","+value+")");
   }
   catch(IOException e){reset();js("disconnected()");}
  });
 }
 @JavascriptInterface public void tunerRead(){
  ui.post(()->{
   if(!requested||feedback==null||out==null)return;
   try{
    byte[] message=Remote.tunerPoll();
    out.send(message,0,message.length);
   }catch(IOException e){reset();js("disconnected()");}
  });
 }
 boolean requested;
 void setTuner(boolean enabled){
  if(out==null)return;
  try{
   byte[] message=Tuner.command(enabled);
   out.send(message,0,message.length);
   if(feedback!=null && (enabled||requested)){
    byte[] page=Remote.tunerPage(enabled);
    out.send(page,0,page.length);
   }
   requested=enabled;
  }catch(IOException e){
   requested=false;
   reset();
   js("disconnected()");
  }
 }
 @JavascriptInterface public void tunerPower(boolean enabled){ui.post(()->setTuner(enabled));}
 public void onDestroy(){if(picker!=null)picker.dismiss();stopScan();reset();web.destroy();super.onDestroy();}
 public void onBackPressed(){
  web.evaluateJavascript("typeof backView==='function' && backView()",result->{
   if(!"true".equals(result))finish();
  });
 }
}
