package studio.remote.fm3;
public class UpdateTest {
 public static void main(String[] args){
  if(Updates.newer("0.15.0","0.15.0")||Updates.newer("0.14.99","0.15.0")
     ||!Updates.newer("0.15.0","0.14.1")||!Updates.newer("0.15.10","0.15.9")
     ||!Updates.newer("1.0.0","0.99.9"))throw new AssertionError();
 }
}
