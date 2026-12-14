package studio.remote.fm3;

// FM3 realtime function 11h. MIDI clocks can occur anywhere in the frame.
final class Tuner {
 interface Display { void update(int note,int string,int fine); }
 private final Display display;
 private final int[] packet=new int[10];
 private int used;
 Tuner(Display display){this.display=display;}
 static byte[] command(boolean enabled){
  byte[] msg={(byte)240,0,1,116,17,17,(byte)(enabled?1:0),0,(byte)247};
  for(int i=0;i<7;i++)msg[7]^=msg[i]&127;
  return msg;
 }
 void read(byte[] bytes,int offset,int length){
  for(int i=offset;i<offset+length;i++){
   int value=bytes[i]&255;
   if(value>=248)continue;
   if(value==240){packet[0]=value;used=1;continue;}
   if(used==0)continue;
   if(value==247){
    // Realtime reports can omit the normal command checksum.
    if((used==9||used==10)&&packet[1]==0&&packet[2]==1&&packet[3]==116
       &&packet[4]==17&&packet[5]==17&&packet[6]<12&&packet[7]<6)
     display.update(packet[6],packet[7]+1,packet[8]);
    used=0;
   }else if(value>=128||used==packet.length)used=0;
   else packet[used++]=value;
  }
 }
}
