package lambda.ex;

import lambda.Procedure;

import java.util.Arrays;

/**
 * @author : gayul.kim
 * @date : 2026. 8. 24.
 * @fileName : M3MeasureTime
 */
public class M3MeasureTime {
    // 공통 로직 , 실행 시간 측정 메서드

    public static void measure(Procedure p) {
        long startNs = System.nanoTime();
        p.run();
        long endNs = System.nanoTime();
        System.out.println("실행 시간 : " + (endNs - startNs) + "ns");
    }

    public static void main(String[] args) {
        // 1. 익명 클래스로 1부터 N까지의 합 구하기
        measure(new Procedure() {
            @Override
            public void run() {
                int N = 100;
                long sum = 0;
                for (int i = 0; i < N; i++) {
                    sum += i;
                }
                System.out.println("[1 부터 " + N + "까지의 모든 합] 결과 : " + sum);
            }
        });

        measure(new Procedure() {
            @Override
            public void run() {
                int[] arr = {4, 3, 2, 1};
                System.out.println("원본 배열 : " + Arrays.toString(arr));
                Arrays.sort(arr);
                System.out.println("정렬 배열 : " + Arrays.toString(arr));
            }
        });
    }
}
