package studio.remote.fm3;
import java.util.Arrays;
public class RemoteTest {
 static byte[] hex(String s){
  byte[] b=new byte[s.length()/2];
  for(int i=0;i<b.length;i++)b[i]=(byte)Integer.parseInt(s.substring(i*2,i*2+2),16);
  return b;
 }
 public static void main(String[] args){
  byte[] numeric=Remote.request(25,118,0);
  if(numeric[5]!=1||numeric[6]!=25||numeric[8]!=118||numeric.length!=23||Remote.request(25,118,1)!=null)throw new AssertionError();
  byte[] dump=Remote.request(3,400,0);
  if(dump[6]!=3||dump[7]!=16||dump[8]!=0||Remote.request(3,512,0)!=null)throw new AssertionError();
  if(!Arrays.equals(Remote.request(13,0,0),new byte[]{-16,0,1,116,17,13,127,127,25,-9})
     ||Remote.request(14,0,127)[6]!=127||Remote.request(12,0,1)[6]!=1
     ||Remote.request(12,0,8)!=null)throw new AssertionError();
  // Compare with the FM3 capture published by ForgeFX MIDI.
  if(!Arrays.equals(Remote.recall(475),new byte[]{-16,0,1,116,17,1,39,0,0,0,0,0,91,3,0,0,0,0,0,0,0,106,-9})
     ||Remote.recall(512)!=null||Remote.recall(-1)!=null)throw new AssertionError();
  for(int p=0;p<512;p++){
   byte[] select=Remote.recall(p);
   int sum=0;
   for(int i=0;i<select.length-1;i++)sum^=select[i];
   if((sum&127)!=0||select[6]!=39||select[12]+128*select[13]!=p)throw new AssertionError();
   byte[] read=Remote.request(13,p,1);
   if(read[5]!=13||read[6]+128*read[7]!=p||read.length!=10)throw new AssertionError();
  }
  if(Remote.request(13,512,1)!=null)throw new AssertionError();
  if(!Arrays.equals(Remote.tunerPoll(),hex("f000017411011900230002000000000000000000002df7"))
     ||Remote.tunerPage(true)[6]!=30||Remote.tunerPage(false)[6]!=8)throw new AssertionError();
  int[] polls={0};
  Remote capture=new Remote((fn,d)->{
   if(fn!=1||d[0]!=25||d[2]!=35||d[4]!=2||d[6]!=110)throw new AssertionError();
   polls[0]++;
  });
  for(byte x:hex("f000017411011900230002006e6d5c10040000000066f7"))capture.feed(new byte[]{x},0,1);
  if(polls[0]!=1||Remote.request(10,146,1)[6]!=18||Remote.request(10,146,1)[7]!=1
     ||Remote.request(10,146,1)[8]!=1||Remote.request(10,146,2)!=null)throw new AssertionError();
  // 256 parameter values exceed the legacy 512 byte frame buffer.
  byte[] poll=Remote.request(31,58,0);
  if(poll.length!=10||poll[5]!=31||poll[6]!=58||Remote.request(31,59,0)!=null)throw new AssertionError();
  byte[] body=new byte[778];
  System.arraycopy(poll,0,body,0,5);
  body[5]=117;body[7]=2;body[26]=52;body[27]=1;
  for(int k=0;k<776;k++)body[776]^=body[k];
  body[776]&=127;body[777]=(byte)247;
  int[] accepted={0};
  Remote bulk=new Remote((fn,d)->{
   if(fn!=117||d.length!=770||d[20]+128*d[21]!=180)throw new AssertionError();
   accepted[0]++;
  });
  for(int k=0;k<body.length;k+=17)bulk.feed(body,k,Math.min(17,body.length-k));
  body[26]^=1;bulk.feed(body,0,body.length);
  if(accepted[0]!=1)throw new AssertionError();
  int[] wahHits={0};
  Remote wah=new Remote((fn,d)->{
   if(fn!=10||!Arrays.equals(d,new int[]{94,0,0}))throw new AssertionError();
   wahHits[0]++;
  });
  byte[] wahSet=Remote.request(10,94,0);
  wah.feed(wahSet,0,wahSet.length);
  if(wahHits[0]!=1||Remote.request(10,94,127)[8]!=127)throw new AssertionError();
  int[] hits={0};
  Remote r=new Remote((fn,d)->{
   if(fn!=11||!Arrays.equals(d,new int[]{118,0,2}))throw new AssertionError();
   hits[0]++;
  });
  byte[] f=Remote.request(11,118,2);
  for(byte x:f)r.feed(new byte[]{x,-8},0,2);
  f[6]^=1;r.feed(f,0,f.length);
  if(hits[0]!=1||Remote.request(11,70,4)!=null||Remote.request(15,0,2)[6]!=2||Remote.request(25,166,14)[8]!=38||Remote.request(25,166,13)!=null||Remote.request(15,0,6)!=null||Remote.request(15,0,0)[6]!=0||Remote.request(15,0,5)[6]!=5||!Arrays.equals(Remote.request(1,0,46),hex("f000017411012e00000000000000000000000000003bf7"))
     ||Remote.request(1,58,6).length!=23||Remote.request(19,0,0).length!=8)
    throw new AssertionError();
 }
}
