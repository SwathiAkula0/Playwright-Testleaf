// Assignment Requirements:
// 1. Create a function that takes a student's score as a parameter.
// 2. Declare and initialize the variable.
// 3. Use `switch` statement inside the function.
// 4. Return the corresponding grade.
// 5. Call the function and print the result.

function studentScore(s)
{
    let score = s

    switch( score)
    {
        case (100):
        {
            console.log(" A+", score)
        }
        break;
    }
}
studentScore(95)