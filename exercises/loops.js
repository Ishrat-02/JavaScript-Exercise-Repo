/**JavaScript code লেখো:
1. sum নামে একটি variable নেবে, যার initial value হবে 0।
2. for loop ব্যবহার করে ১ থেকে ১০ পর্যন্ত সংখ্যাগুলো যোগ করবে।
3. শেষে console.log() দিয়ে total দেখাবে। */

let sum = 0;

for (let i = 1; i <= 10; i++) {
  sum = sum + i;
}

console.log(sum);

//Challenge 1: ১ থেকে ১০০ পর্যন্ত সব সংখ্যার যোগফল বের করো।

let Sum = 0;
for ( let i=1 ; i<= 100 ; i++)
{
  Sum = Sum + i;

}
console.log(Sum);

//Challenge 2: ১ থেকে ২০ পর্যন্ত শুধু জোড় সংখ্যাগুলোর যোগফল বের করো।

let suM =0 ;
for (let i=0; i<= 20; i+=2)
{
  suM = suM + i;
}
console.log(suM);

//while loop ব্যবহার করে ১ থেকে ১০ পর্যন্ত সব সংখ্যার যোগফল বের করো।

let i = 1;
let sUm = 0;

while(i<=10)
{
  i++;
  sUm = sUm + i;
}
console.log(sUm);


//Challenge 1: while loop ব্যবহার করে ১ থেকে ২০ পর্যন্ত শুধু বিজোড় সংখ্যা print করো।
let j =1;

while(j<=20)
{
  console.log(j);
  j+=2;
}

//এবার while loop ব্যবহার করে ১ থেকে ১০ পর্যন্ত সংখ্যাগুলোর যোগফল বের করো।

let t =1;
let sUM = 0;
while(t<=10)
{
 sUM = sUM+t;
  t+=1;
}
 console.log(sUM);

 /**Q3. Independent Coding Challenge

১ থেকে ২০ পর্যন্ত সংখ্যা print করবে, কিন্তু:
- ৫ এ পৌঁছালে loop বন্ধ হবে না।
- ৫ এবং ১০ বাদ দিতে হবে।
- বাকি সংখ্যাগুলো print করতে হবে।
এখানে continue ব্যবহার করবে। */
for(let i=1; i<=20;i++)
{
  if(i===5 || i===10)
    continue;
  console.log(i);
}

/**এবার Nested Loop-এর সবচেয়ে গুরুত্বপূর্ণ Practice
আমরা এই pattern তৈরি করব:
*
**
***
****
*****    */

for(let i=1; i<=5; i++)
{
  for(let j=1; j<=i; j++) {
    process.stdout.write("*");
  } 
   console.log("");
}

/**এবার উল্টো pattern তৈরি করো:
*****
****
***
**
*   */
for(let i=1; i<=5; i++)
{
  for(let j=5; j>=i; j--)
  {
    process.stdout.write("*");
  }
  console.log();
}
/**এবার এই pattern তৈরি করো:
1
12
123
1234
12345


শর্ত:
- Nested for loop ব্যবহার করবে।
- process.stdout.write() ব্যবহার করবে। */

for(let i=1; i<=5; i++)
{
  for(let j=1; j<=i; j++)
  {
    process.stdout.write(String(j));
  }
  console.log()
}

//for loop ebong continue use kore 1 theke 30 porjonto shudhu 3 diye divisible number print koro.
for (let i=1; i<=30; i++)
{
  if(i % 3 !==0)
  {
      continue;
  }
  console.log(i)
}

/**Challenge: Number Analysis

1 theke 50 porjonto:
1. Shob even number print korte hobe।
2. Shob odd number print korte hobe।
3. Shob number-er total sum calculate korte hobe।
4. 5 diye divisible number skip korte hobe na—segulo alada kore print korte hobe।
Rules:
- At least ekta for loop use korbe.
- if/else use korte parbe.
- continue use korte parbe. */
for(let i=1; i<=50; i++)
{
  if(i%2!==0)
  {
    continue;
  }
  console.log("Even number:", i)
}


for(let i=1; i<=50; i++){
  if(i%2 ===0)
  {
    continue;
  }
  console.log("Odd numbers:", i)
}

let summ = 0;
for(let i=1; i<=50; i++){
   summ=summ+i;
  
}
console.log("Total: ",summ)


for(let i=1; i<=50; i++){
 if(i%5!==0)
  {
    continue;
  }
  console.log("divisal number:", i)
}
