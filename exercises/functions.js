
/**Independent Coding: নিজে একটি function তৈরি করো:
- Function name: calculateTotal
- Parameters: price, quantity
- কাজ: price × quantity হিসাব করে print করবে।
- Function-টি তিনবার call করবে, প্রতিবার আলাদা price ও quantity দিয়ে। */
function calculateTotal(price, quantity)
{
  console.log(price*quantity)
}

calculateTotal(100,2)
calculateTotal(200,3)
calculateTotal(300,4)

/**Requirement:
- Function name: calculateDiscount
- Parameters: price, discount
- Discount-এর পর final price বের করবে।
- Result return করবে।
- Function call করে result finalPrice variable-এ রাখবে।
- তারপর console.log() দিয়ে দেখাবে।
Example: Price = 1000, Discount = 10% */
function calculateDiscount(price, discount) {
    let discountAmount = price * (discount / 100);

    let finalPrice = price - discountAmount;

    return finalPrice;
}

let result = calculateDiscount(1000, 10);

console.log(result);

let newPrice = result * 2;

console.log(newPrice);

/**একটি Arrow Function তৈরি করো:
- নাম: calculateAge
- Parameter: birthYear
- কাজ: 2026 - birthYear হিসাব করে return করবে।
- calculateAge(2000) call করে result print করবে। */
const greet = name => {
  return "Hello " + name;
}; const calculateAge = birthYear =>{
  return 2026-birthYear;
};

console.log(calculateAge(2000))
