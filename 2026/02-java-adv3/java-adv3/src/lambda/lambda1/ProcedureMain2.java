package lambda.lambda1;

import lambda.Procedure;

/**
 * @author : gayul.kim
 * @date : 2026. 8. 22.
 * @fileName : ProcedureMain1
 */
public class ProcedureMain1 {
    public static void main(String[] args) {
        Procedure procedure = new Procedure(){

            @Override
            public void run() {
                System.out.println("Hello ! lambda ");
            }
        };

        procedure.run();
    }
}
