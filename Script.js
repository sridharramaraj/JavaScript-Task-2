// Name: Sridhar R



// SECTION 1 – Basic Arithmetic


console.log("SECTION 1");

console.log("1:", 25 + 4, 25 - 4, 25 * 4, 25 / 4);
console.log("2:", 100 % 30);
console.log("3:", 7 ** 2);
console.log("4:", 2 ** 5);

let num = 50;
console.log("5:", num / 5);

console.log("6:", 45 % 6);
console.log("7:", 0.5 * 8);
console.log("8:", 75 - 200);
console.log("9:", 10 + 20 + 30);
console.log("10:", 9 % 2);


// SECTION 2 – Increment / Decrement


console.log("SECTION 2");

let a = 5
console.log("11:", a++)
console.log("12:", a)

a = 5
console.log("13:", ++a)
console.log("14:", a)

a = 10
let b = a++
console.log("15:", a, b)

a = 10
b = ++a
console.log("16:", a, b)

a = 1
b = a++ + a++
console.log("17:", a, b)

a = 1
b = ++a + ++a
console.log("18:", a, b)

a = 3
a = a++
console.log("19:", a)

a = 3
a = ++a
console.log("20:", a)

let x = 5
let y = --x
console.log("21:", x, y)

x = 5
y = x--
console.log("22:", x, y)

a = 2
b = a++ + ++a + a++
console.log("23:", a, b)

a = 4
b = --a + a-- + --a
console.log("24:", a, b)

a = 1
b = ++a + a++ + ++a
console.log("25:", a, b)

a = 5
b = a++ + a++ + a++
console.log("26:", a, b)

a = 10
a += a++
console.log("27:", a)



// SECTION 3 – Assignment Operators


console.log("SECTION 3");

let c = 10
c += 5
console.log("28:", c)

c = 20
c -= 8
console.log("29:", c)

c = 7
c *= 3
console.log("30:", c)

c = 40
c /= 5
console.log("31:", c)

c = 25
c %= 4
console.log("32:", c)

let d = 5
d += 3
d *= 2
console.log("33:", d)

d = 10
d -= 2
d /= 4
console.log("34:", d)

d = 8
d %= 3
console.log("35:", d)

d = 6
d += d
console.log("36:", d)

d = 2
d *= d += 3
console.log("37:", d)


// SECTION 4 – Comparison


console.log("SECTION 4");

console.log("38:", 5 == "5")
console.log("39:", 5 === "5")
console.log("40:", 0 == false)
console.log("41:", 0 === false)
console.log("42:", null == undefined)
console.log("43:", null === undefined)
console.log("44:", "10" > 5)
console.log("45:", "2" > "10")
console.log("46:", true == 1)
console.log("47:", true === 1)


// SECTION 5 – Logical Operators


console.log("SECTION 5");

console.log("48:", true && false)
console.log("49:", true || false)
console.log("50:", false || false)
console.log("51:", !true)
console.log("52:", !(5 > 2))
console.log("53:", 5 > 3 && 10 > 5)
console.log("54:", 5 > 3 && 10 < 5)
console.log("55:", 5 < 3 || 10 < 5)
console.log("56:", 5 < 3 || 10 > 5)
console.log("57:", (5 > 2 && 3 > 1) || (10 < 2))


// SECTION 6 – Ternary Operator


console.log("SECTION 6");

let age = 20
console.log("58:", age >= 18 ? "Adult" : "Minor")

let marks = 45
console.log("59:", marks >= 50 ? "Pass" : "Fail")

let number = 7
console.log("60:", number % 2 == 0 ? "Even" : "Odd")

let score = 85
let grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 50 ? "C" : "Fail"
console.log("61:", grade)

let n = -5
console.log("62:", n >= 0 ? "Positive" : "Negative")



// SECTION 7 – String & Concatenation


console.log("SECTION 7");

console.log("63:", "Hello" + " " + "World")

let first = "Sridhar"
let last = "R"
console.log("64:", first + " " + last)

console.log("65:", `${first} ${last}`)

console.log("66:", "10" + 5)
console.log("67:", 5 + "10")



// SECTION 8 – Implicit Type Conversion


console.log("SECTION 8");

console.log("68:", "5" + 2)
console.log("69:", "5" - 2)
console.log("70:", "5" * 2)
console.log("71:", true + 1)
console.log("72:", false + "1")



// SECTION 9 – Explicit Conversion


console.log("SECTION 9");

console.log("73:", Number("123"))
console.log("74:", Number("abc"))
console.log("75:", Number(true))
console.log("76:", Boolean(""))
console.log("77:", Boolean("hello"))




// FINAL RAPID FIRE ROUND
// Answers : 



// 1. Difference between == and ===

// ==  → Loose Equality (checks value only)
// Example: 5 == "5"  → true

// === → Strict Equality (checks value and data type)
// Example: 5 === "5" → false


// 2. Difference between a++ and ++a

// a++ → Post Increment (use value first, then increase)
// Example:
// let a = 5
// console.log(a++) → 5
// console.log(a)   → 6

// ++a → Pre Increment (increase first, then use value)
// Example:
// let a = 5
// console.log(++a) → 6


// 3. All Falsy Values in JavaScript

// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN


// 4. Why "5" - 2 works but "5" + 2 behaves differently

// "5" - 2 → converts string to number → result = 3
// "5" + 2 → string concatenation → result = "52"


// 5. Why null == undefined is true

// In loose equality (==), JavaScript treats null and undefined as equal
// null == undefined → true

// But strict equality checks type
// null === undefined → false