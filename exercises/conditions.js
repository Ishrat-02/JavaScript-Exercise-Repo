/*Challenge 1: Age Checker
একটি variable-এ বয়স রাখবে।

নিয়ম:
- বয়স ১৮ বা বেশি হলে "You are eligible"
- অন্যথায় "You are not eligible"
শর্ত: if...else ব্যবহার করবে। */


let age = 15;
if (age >= 18)
{
  console.log("You are eligible")
}
else 
{
  console.log("You are not eligible")
}


/*Challenge 2: Positive, Negative or Zero
একটি number দেওয়া থাকবে।

নিয়ম:
- Number 0-এর বেশি হলে "Positive"
- Number 0-এর কম হলে "Negative"
- Number 0 হলে "Zero"
শর্ত: if, else if, else ব্যবহার করবে। */

let num = 2

if(num > 0)
{
  console.log("Positive")
}
else if (num < 0)
{
  console.log("Negative")
}
else 
{
  console.log("Zero")
}

/**Challenge 3: Login System
তিনটি variable তৈরি করবে:
let emailCorrect = true;
let passwordCorrect = false;
let isBlocked = false;


নিয়ম:
- Email এবং password দুটোই সঠিক হতে হবে।
- Account blocked হওয়া যাবে না।
- সব শর্ত পূরণ হলে "Login Successful"।
- অন্যথায় "Login Failed"।
শর্ত: if...else, && এবং ! ব্যবহার করবে। */

let emailCorrect = true;
let passwordCorrect = false;
let isBlocked = false;

if( emailCorrect && passwordCorrect && !isBlocked)
{
  console.log("Login Successful")
}
else 
{
  console.log("Login Failed")
}

/**একটি Movie Ticket Booking System তৈরি করো।

নিয়ম:
1. User-এর বয়স ১৮ বা তার বেশি হতে হবে।
2. বয়স ঠিক থাকলে পরীক্ষা করবে user-এর কাছে membership আছে কি না।
3. Membership থাকলে "Premium Ticket Available" print করবে।
4. Membership না থাকলে "Regular Ticket Available" print করবে।
5. বয়স ১৮-এর কম হলে "Not Eligible" print করবে।
এই variables ব্যবহার করো:
const age = 22;
const hasMembership = true;
শর্ত: অবশ্যই Nested if ব্যবহার করবে। && দিয়ে দুটি condition একসঙ্গে লিখবে না। */

const aGe = 18;
const membership = true;
if (aGe >= 18)
{
  if(membership)
  {
    console.log("Premium Ticket Available")
  }
  else
  {
     console.log("Regular Ticket Available")
  }
}
else 
{
  console.log("Not Eligible")
}

/**Challenge: Electricity Bill Calculator

একটি electricity billing system তৈরি করো।

নিয়ম:
Electricity Units	Bill Rate
0–100	5 টাকা/unit
101–200	7 টাকা/unit
200-এর বেশি	10 টাকা/unit

তিনটি variable তৈরি করো:
const units = 150;
let bill;


তোমার কাজ:
1. if...else if...else ব্যবহার করে rate নির্ধারণ করবে।
2. Bill হিসাব করবে: units * rate।
3. শেষে console.log() দিয়ে মোট bill দেখাবে।
Example: 150 units হলে rate হবে 7 টাকা এবং total bill হবে 1050 টাকা।
 */
const units = 150;
let rate;
let bill;

if (units >= 0 && units <= 100) {
  rate = 5;
}
else if (units <= 200 && units >= 101) {
  rate = 7;
}
else if(units >200){
  rate = 10;
}
else {
    console.log ("Invalid units")
}

bill = units * rate;
console.log("Bill:", bill, "Tk");

/**Final Challenge: Grade Calculator
একটি variable থাকবে:
const marks = 85;


নিয়ম:
- 80–100 → A+
- 70–79 → A
- 60–69 → A-
- 50–59 → B
- 33–49 → C
- 0–32 → Fail
- 100-এর বেশি অথবা 0-এর কম → Invalid Marks
শর্ত: if, else if, else ব্যবহার করবে। */

const grade = 85;
if(grade>=80 && grade <=100)
{
  console.log("A+")
}
else if(grade>=70 && grade <=79)
{
  console.log("A")
}
else if(grade>=60 && grade <=69)
{
  console.log("A-")
}
else if(grade>=50 && grade <=59)
{
  console.log("B")
}
else if(grade>=33 && grade <=49)
{
  console.log("C")
}
else if(grade>=0 && grade <=32)
{
  console.log("Fail")
}
else
  {
  console.log("Invalid Marks")
}