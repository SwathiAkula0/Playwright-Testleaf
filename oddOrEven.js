// Assignment Requirements:
// 1. Create a function named `isOddOrEven` that takes a number as a parameter
// 2. Declare and initialize the variable
// 3. Use a conditional statement to check if the number is divisible by 2
// 4. Call the function and print the result

function isOddOrEven(num)
{
    let num1 = num
 for(let i = 0; i<=num1;i++)
 {
    if(i%2==0)
    {console.log(i , " Even ")}
    else
    {
        console.log(i , " Odd ")
    }
 }
}
isOddOrEven(5)