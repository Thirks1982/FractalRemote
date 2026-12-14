package studio.remote.fm3;
public class ScanPolicyTest {
 public static void main(String[] args){
  ScanPolicy p=new ScanPolicy();
  p.start(0);p.fail(2,400);
  if(p.waitMs(500)!=30900||p.waitMs(31400)!=0)throw new AssertionError();
  for(int i=0;i<4;i++)p.start(32000+i);
  if(p.waitMs(33000)!=30000||p.waitMs(63000)!=0)throw new AssertionError();
  if(!ScanPolicy.reason(2).contains("register"))throw new AssertionError();
 }
}
