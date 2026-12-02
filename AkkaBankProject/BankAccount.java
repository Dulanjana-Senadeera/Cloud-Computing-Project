import akka.actor.AbstractActor  ;

public class BankAccount extends AbstractActor {
    
    private double balance  =  100.0 ; 

    @Override
    public void preStart()  {
        System.out.println ( "Initial account balance: £"  +  String.format ("%.2f", balance )) ;
    }

    @Override
    public Receive createReceive()  {
        return receiveBuilder ()
                .match( Deposit.class, deposit ->  {
                    balance  +=  deposit.getAmount() ;
                    System.out.println ( "Deposit: £"  +  String.format ( "%.2f",deposit.getAmount()) + 
                                       " | New Balance: £"  + String.format ( "%.2f", balance )) ;
                })
                .match(Withdrawal.class, withdrawal  ->  {
                    
                    balance  +=  withdrawal.getAmount() ; 
                    System.out.println ( "Withdrawal: £"  +  String.format ( "%.2f", withdrawal.getAmount())  + 
                                       " | New Balance: £"  +  String.format ( "%.2f", balance)) ;
                })
                .build() ;
    }
}