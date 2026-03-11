//Create a function to check if a number is palindrome using aritmetic operations. A palindrome number is a number that remains the same when its digits are reversed. For example, 121 is a palindrome, while 123 is not.
//Example              OUTPUT
//is Palindrome(123)   false
//is Palindrome(121)   true
function isPalindrome(num) {
let original = num;
let rever = 0;
//reversing the number
while (num > 0) {
    //We get the last digit of the number and add it to the r variable
    rever = rever * 10 + num % 10;
    //We remove the last digit from the number by dividing it by 10 and taking the integer part
    num = (num - num % 10) / 10;
}
//We compare the original with the reversed number.
//If is equal is true, otherwise is false
return original === rever;
}
pal1 = 321;
pal2 = 123454321;
console.log("is palindrome?",pal1, isPalindrome(pal1));
console.log("is palindrome?",pal2, isPalindrome(pal2));