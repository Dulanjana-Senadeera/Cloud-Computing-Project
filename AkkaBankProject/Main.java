import akka.actor.ActorRef  ;
import akka.actor.ActorSystem  ;
import akka.actor.Props  ;
import java.util.Random  ;

public class Main  {
    public static void main(String[] args)  {
        
        ActorSystem system  =  ActorSystem.create( "BankSimulationSystem" ) ;

        ActorRef bankAccountActor  =  system.actorOf(Props.create(BankAccount.class),  "bankAccountActor" ) ;

        Random random  =  new Random() ;

        
        for (int i  =  0; i  <  10; i++) {
            double randomValue  =  -1000 + (  2000 * random.nextDouble()) ;

            if (randomValue  >  0)  {
                bankAccountActor.tell (new Deposit( randomValue ),  ActorRef.noSender()) ;
            } else if ( randomValue < 0) {
                bankAccountActor.tell( new Withdrawal( randomValue ), ActorRef.noSender()) ;
            }
        }

        try {
            Thread.sleep( 2000 ) ;
        } catch ( InterruptedException e) {
            e.printStackTrace() ;
        }
        
        System.out.println ( "All transactions processed. Terminating system." ) ;
        system.terminate() ;
    }
}