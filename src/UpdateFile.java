package studio.remote.fm3;
import android.content.*;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.database.*;
import java.io.*;

public class UpdateFile extends ContentProvider {
 static final Uri URI=Uri.parse("content://studio.remote.fm3.updates/update.apk");
 static final String MIME="application/vnd.android.package-archive";
 static File apk(Context c){return new File(c.getCacheDir(),"update.apk");}
 public boolean onCreate(){return true;}
 public String getType(Uri u){return URI.equals(u)?MIME:null;}
 public Cursor query(Uri u,String[] cols,String where,String[] args,String sort){
  if(!URI.equals(u))return null;
  if(cols==null)cols=new String[]{"_display_name","_size"};
  MatrixCursor c=new MatrixCursor(cols);
  MatrixCursor.RowBuilder row=c.newRow();
  for(String col:cols)row.add("_display_name".equals(col)?"FractalRemote.apk":"_size".equals(col)?Long.valueOf(apk(getContext()).length()):null);
  return c;
 }
 public ParcelFileDescriptor openFile(Uri u,String mode)throws FileNotFoundException{
  if(!URI.equals(u)||!"r".equals(mode))throw new FileNotFoundException();
  return ParcelFileDescriptor.open(apk(getContext()),ParcelFileDescriptor.MODE_READ_ONLY);
 }
 public Uri insert(Uri u,ContentValues v){throw new UnsupportedOperationException();}
 public int update(Uri u,ContentValues v,String s,String[] a){throw new UnsupportedOperationException();}
 public int delete(Uri u,String s,String[] a){throw new UnsupportedOperationException();}
}
