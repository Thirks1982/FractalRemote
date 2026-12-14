package studio.remote.fm3;
import java.util.Arrays;
public class TunerTest {
 public static void main(String[] args){
  int[] calls={0};
  Tuner decoder=new Tuner((n,s,f)->{
   if(n!=7||s!=6||f!=63)throw new AssertionError();
   calls[0]++;
  });
  byte[] frame={0,-16,0,1,116,17,17,7,-8,5,63,0,-9};
  for(int i=1;i<frame.length;i++)decoder.read(frame,i,1);
  frame[11]=-9;
  decoder.read(frame,1,11);
  frame[5]=16;
  decoder.read(frame,1,11);
  frame[5]=17;frame[6]=12;
  decoder.read(frame,1,11);
  if(calls[0]!=2)throw new AssertionError();
  for(int i=0;i<2;i++){
   byte[] cmd=Tuner.command(i==1);
   if(!Arrays.equals(cmd,new byte[]{-16,0,1,116,17,17,(byte)i,(byte)(5^i),-9}))throw new AssertionError();
  }
 }
}
