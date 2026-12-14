package studio.remote.fm3;
import java.util.Arrays;

// Bound the receiver even when unrelated SysEx (e.g. a preset dump) is present.
final class Remote {
 interface Listener { void packet(int function,int[] data); }
 final Listener sink;
 Remote(Listener target){sink=target;}
 private final int[] buf=new int[3100];
 private int size;
 void feed(byte[] b,int start,int count){
  for(int j=start;j<start+count;j++){
   int v=b[j]&255;
   if(v>=248)continue;
   if(v==240){size=1;buf[0]=240;continue;}
   if(size==0)continue;
   if(v==247){
    if(size>=7 && buf[1]==0 && buf[2]==1 && buf[3]==116 && buf[4]==17){
     int sum=0;
     for(int k=0;k<size;k++)sum^=buf[k];
     int fn=buf[5];
     if((sum&127)==0 && ((fn>=116&&fn<=121)||fn==19||fn==1||fn==15||(fn>=10&&fn<=14)))
      sink.packet(fn,Arrays.copyOfRange(buf,6,size-1));
    }
    size=0;
   }else if(v>=128||size==buf.length)size=0;
   else buf[size++]=v;
  }
 }
 static byte[] request(int fn,int block,int value){
  if(block<0||block>((fn==13||fn==3)?511:201))return null;
  int[] payload;
  if(fn==3&&value==0)payload=new int[]{block>>7,block&127,0};
  else if(fn==19)payload=new int[0];
  else if(fn==31&&block==58&&value==0)payload=new int[]{58,0};
  else if(fn==10&&block>=46&&block<=198&&(value==0||value==1||value==127))
   payload=new int[]{block&127,block>>7,value};
  else if(fn==13 && value==1)payload=new int[]{block&127,block>>7};
  else if(fn==13 && block==0 && value==0)payload=new int[]{127,127};
  else if(fn==14 && (value==127||value>=0&&value<=7))payload=new int[]{value};
  else if(fn==12 && (value==127||value>=0&&value<=7))payload=new int[]{value};
  else if(fn==15&&block==0&&(value==127||value==0||value==1||value==2||value==3||value==4||value==5))payload=new int[]{value};
  else if(fn==11 && (value==127||value>=0&&value<=3))
   payload=new int[]{block&127,block>>7,value};
  else if(fn==25&&((block==118&&value==0)||(block==58&&value==6)||(block==70&&value==7))){
   payload=new int[15];payload[0]=25;payload[2]=block;payload[4]=value;fn=1;
  }
  else if(fn==25&&block==166&&value==14){
   payload=new int[15];payload[0]=25;payload[2]=38;payload[3]=1;payload[4]=14;fn=1;
  }
  else if(fn==1&&block==0&&value==46){payload=new int[15];payload[0]=46;}
  else if(fn==1 && value>=0 && value<=127)
   payload=new int[]{31,0,block&127,block>>7,value,0,0,0,0,0,0,0,0,0,0};
  else return null;
  return envelope(fn,payload);
 }
 // FM3 preset recall (01/27). Store and name requests use other opcodes.
 static byte[] recall(int slot){
  if(slot<0 || slot>=512)return null;
  int[] payload=new int[15];
  payload[0]=0x27;
  payload[6]=slot&127;
  payload[7]=slot>>7;
  return envelope(1,payload);
 }
 static byte[] tunerPage(boolean open){return envelope(18,new int[]{open?30:8});}
 static byte[] tunerPoll(){
  int[] payload=new int[15];
  payload[0]=25;payload[2]=35;payload[4]=2;
  return envelope(1,payload);
 }
 private static byte[] envelope(int fn,int[] payload){
  byte[] frame=Arrays.copyOf(new byte[]{-16,0,1,116,17,(byte)fn},8+payload.length);
  for(int i=0;i<payload.length;i++)frame[6+i]=(byte)payload[i];
  int checksum=0;
  for(byte v:frame)checksum^=v;
  frame[frame.length-2]=(byte)(checksum&127);
  frame[frame.length-1]=-9;
  return frame;
 }
}
