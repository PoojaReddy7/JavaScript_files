//Byte code will not be generated for lambda expression
//For multiple stmts curly braces & return stmt is used
// package Lambda_Expression;

public class CalculatorDriver {
	public static void main(String[] args) {
		


		Calculator add = (x,y) -> (x+y);     // lambda expression. no need of return
			System.out.println(add.task(10,20));
			
		Calculator sub = (x,y) -> (x-y);
			System.out.println(sub.task(10,20));
			
			Calculator div = (a,b) -> {
										System.out.print("Divisions of "+a+" and "+b+ " is :");
										return a/b;
									  };
		    System.out.println(div);
				System.out.print(div.task(40,20));			
   }
}

/* output:
30
-10
CalculatorDriver$$Lambda$3/303563356@816f27d   (class file is generated & destroyed at the same time that's why we got 2 dollar symbols.
CalculatorDriver$$Lambda$3 -> for this the class file is not generated)
Divisions of 40 and 20 is :2
 */