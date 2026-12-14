package studio.remote.fm3;

import android.content.ContentResolver;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.util.Base64;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;

final class GearImage {
 static final int MAX_BYTES=12*1024*1024;
 // Decode only the user's selection, without enabling WebView content access.
 static String read(ContentResolver resolver,Uri uri) throws IOException {
  if(uri==null||!"content".equals(uri.getScheme()))throw new IOException();
  ByteArrayOutputStream bytes=new ByteArrayOutputStream();
  try(InputStream stream=resolver.openInputStream(uri)){
   if(stream==null)throw new IOException();
   byte[] chunk=new byte[16384];
   int count;
   while((count=stream.read(chunk))!=-1){
    if(count>MAX_BYTES-bytes.size())throw new IOException();
    bytes.write(chunk,0,count);
   }
  }
  byte[] input=bytes.toByteArray();
  BitmapFactory.Options opts=new BitmapFactory.Options();
  opts.inJustDecodeBounds=true;
  BitmapFactory.decodeByteArray(input,0,input.length,opts);
  if(opts.outWidth<=0||opts.outHeight<=0||Math.max(opts.outWidth,opts.outHeight)>8192||
     (long)opts.outWidth*opts.outHeight>32000000L||
     !("image/png".equals(opts.outMimeType)||"image/jpeg".equals(opts.outMimeType)||"image/webp".equals(opts.outMimeType)))
   throw new IOException();
  // Keep the original encoding and EXIF orientation for the shared WebView decoder.
  return Base64.encodeToString(input,Base64.NO_WRAP);
 }
}
