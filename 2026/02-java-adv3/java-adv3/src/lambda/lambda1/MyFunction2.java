package lambda.lambda1;

import lambda.MyFuntion;

/**
 * @author : gayul.kim
 * @date : 2026. 8. 22.
 * @fileName : MyFunction1
 */
public class MyFunction1 {
    public static void main(String[] args) {
        MyFuntion myFuntion = new MyFuntion() {
            @Override
            public int apply(int a, int b) {
                return a + b;
            }
        };
        
        myFuntion.apply(1,2);
    }
}
