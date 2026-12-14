package studio.remote.fm3;
import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.net.Uri;
import android.provider.Settings;
import android.widget.EditText;
import java.io.*;
import java.net.*;
import java.util.Arrays;
import java.util.concurrent.Executors;
import org.json.*;

final class Updates {
 static final String REPO="Thirks1982/FractalRemote";
 static final String API="https://api.github.com/repos/"+REPO+"/releases/";
 static final String PAGE="https://github.com/"+REPO+"/releases/latest";
 static final java.util.concurrent.ExecutorService worker=Executors.newSingleThreadExecutor();
 static final int LIMIT=32000000;
 static void show(Activity a){
  EditText field=new EditText(a);
  field.setHint("Optional read-only GitHub token");
  field.setInputType(129);
  field.setSaveEnabled(false);
  field.setImportantForAutofill(android.view.View.IMPORTANT_FOR_AUTOFILL_NO);
  AlertDialog.Builder b=new AlertDialog.Builder(a).setTitle("Fractal Remote 0.15.0")
   .setMessage("Open GitHub to download with your signed-in account. For a direct check, enter a fine-grained token with Contents read access to "+REPO+" only. It is never saved.")
   .setView(field).setPositiveButton("Check now",(d,w)->{
    String key=field.getText().toString().trim();field.setText("");
    if(key.isEmpty()){open(a,new Intent(Intent.ACTION_VIEW,Uri.parse(PAGE)));return;}
    run(a,"Checking GitHub…",()->check(a,key));
   }).setNegativeButton("GitHub",(d,w)->open(a,new Intent(Intent.ACTION_VIEW,Uri.parse(PAGE))));
  if(UpdateFile.apk(a).isFile())b.setNeutralButton("Install saved",(d,w)->run(a,"Checking APK…",()->{
   verify(a,UpdateFile.apk(a),null);a.runOnUiThread(()->install(a));
  }));
  b.show();
 }
 static void message(Activity a,String msg){
  if(!a.isDestroyed()&&!a.isFinishing())new AlertDialog.Builder(a).setMessage(msg).setPositiveButton("OK",null).show();
 }
 static void open(Activity a,Intent i){
  try{a.startActivity(i);}catch(RuntimeException e){message(a,"Unable to open this action on this device.");}
 }
 interface Job{void start()throws Exception;}
 static void run(Activity a,String text,Job job){
  AlertDialog progress=new AlertDialog.Builder(a).setMessage(text).setCancelable(false).show();
  worker.execute(()->{
   try{job.start();}
   catch(Exception e){a.runOnUiThread(()->message(a,e instanceof Failure?e.getMessage():"Update failed. Check your connection and GitHub access."));}
   finally{a.runOnUiThread(()->{if(!a.isDestroyed())progress.dismiss();});}
  });
 }
 static class Failure extends IOException{Failure(String s){super(s);}}
 static void get(String path,String key,OutputStream out,int limit)throws IOException{
  URL url=new URL(API+path);
  for(int redirects=0;redirects<4;redirects++){
   HttpURLConnection c=(HttpURLConnection)url.openConnection();
   try{
    c.setInstanceFollowRedirects(false);c.setUseCaches(false);
    c.setConnectTimeout(10000);c.setReadTimeout(20000);
    c.setRequestProperty("User-Agent","FractalRemote-Android");
    if(redirects==0){
     c.setRequestProperty("Authorization","Bearer "+key);
     c.setRequestProperty("Accept",path.equals("latest")?"application/vnd.github+json":"application/octet-stream");
    }
    int code=c.getResponseCode();
    if(code>=300&&code<400){
     url=new URL(url,c.getHeaderField("Location"));
     if(!url.getProtocol().equals("https")||!url.getHost().endsWith(".githubusercontent.com"))throw new Failure("Unexpected download location.");
     continue;
    }
    if(code!=200)throw new Failure("GitHub returned "+code+". Check repository access and the latest published release.");
    try(InputStream in=c.getInputStream()){
     byte[] buf=new byte[16384];int n;
     while((n=in.read(buf))!=-1){if((limit-=n)<0)throw new Failure("Download too large.");out.write(buf,0,n);}
    }
    return;
   }finally{c.disconnect();}
  }
  throw new Failure("Too many redirects.");
 }
 static void check(Activity a,String key)throws Exception{
  ByteArrayOutputStream buf=new ByteArrayOutputStream();
  get("latest",key,buf,1000000);
  JSONObject release=new JSONObject(buf.toString("UTF-8"));
  String v=release.getString("tag_name").replaceFirst("^v","");
  if(!v.matches("[0-9]+[.][0-9]+[.][0-9]+"))throw new Failure("Unrecognized release tag.");
  String current=installed(a).versionName;
  if(!newer(v,current)){a.runOnUiThread(()->message(a,"Up to date · "+current));return;}
  JSONArray assets=release.getJSONArray("assets");
  for(int i=0;i<assets.length();i++){
   JSONObject asset=assets.getJSONObject(i);
   if(!asset.getString("name").equals("FractalRemote-"+v+".apk"))continue;
   long id=asset.getLong("id");
   a.runOnUiThread(()->{
    if(a.isDestroyed()||a.isFinishing())return;
    new AlertDialog.Builder(a).setTitle("Update to "+v+"?").setMessage("Download from "+REPO+" and verify the app signature before installation.")
     .setNegativeButton("Later",null).setPositiveButton("Download",(d,w)->run(a,"Downloading "+v+"…",()->{
      File tmp=File.createTempFile("download",".apk",a.getCacheDir());
      try{
       try(FileOutputStream out=new FileOutputStream(tmp)){get("assets/"+id,key,out,LIMIT);}
       verify(a,tmp,v);
       if(!tmp.renameTo(UpdateFile.apk(a)))throw new IOException();
       a.runOnUiThread(()->install(a));
      }finally{tmp.delete();}
     })).show();
   });
   return;
  }
  throw new Failure("No matching APK in the latest release.");
 }
 static boolean newer(String v,String current){
  String[] x=v.split("[.]"),y=current.split("[.]");
  for(int i=0;i<3;i++){int cmp=Integer.compare(Integer.parseInt(x[i]),Integer.parseInt(y[i]));if(cmp!=0)return cmp>0;}
  return false;
 }
 static PackageInfo installed(Activity a)throws Exception{return a.getPackageManager().getPackageInfo(a.getPackageName(),PackageManager.GET_SIGNATURES);}
 static void verify(Activity a,File file,String version)throws Exception{
  PackageInfo old=installed(a),p=a.getPackageManager().getPackageArchiveInfo(file.getPath(),PackageManager.GET_SIGNATURES);
  if(p==null||!old.packageName.equals(p.packageName)||p.versionCode<=old.versionCode||
     (version!=null&&!version.equals(p.versionName))||old.signatures==null||old.signatures.length==0||
     !Arrays.equals(old.signatures,p.signatures))throw new Failure("APK rejected. Check the app, version and signing key.");
 }
 static void install(Activity a){
  if(a.isDestroyed()||a.isFinishing())return;
  if(!a.getPackageManager().canRequestPackageInstalls()){
   new AlertDialog.Builder(a).setMessage("Allow installs from Fractal Remote, then return to Updates and tap Install saved.")
    .setNegativeButton("Later",null).setPositiveButton("Settings",(d,w)->open(a,new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+a.getPackageName())))).show();
  }else open(a,new Intent(Intent.ACTION_VIEW).setDataAndType(UpdateFile.URI,UpdateFile.MIME).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
 }
}
