package studio.remote.fm3;

final class ScanPolicy {
 private final java.util.ArrayDeque<Long> starts=new java.util.ArrayDeque<>();
 private long resumeAt;
 long waitMs(long now){
  while(!starts.isEmpty()&&starts.peekFirst()+31000<=now)starts.removeFirst();
  long next=starts.size()>=4?Math.max(resumeAt,starts.peekFirst()+31000):resumeAt;
  return Math.max(0,next-now);
 }
 void start(long now){starts.addLast(now);}
 void fail(int code,long now){if(code==2||code==6)resumeAt=now+31000;}
 static String reason(int code){
  switch(code){
   case 1:return "A scan is already running.";
   case 2:return "Android could not register the Bluetooth scanner. Close other BLE apps. If this persists, turn Bluetooth off and back on or restart the phone.";
   case 3:return "Android reported an internal Bluetooth error.";
   case 4:return "This device does not support the requested scan.";
   case 5:return "Android has no free Bluetooth scanner resources.";
   case 6:return "Android limited repeated scans.";
   default:return "Android could not start Bluetooth discovery.";
  }
 }
}
