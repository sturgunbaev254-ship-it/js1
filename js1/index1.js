// let height = +prompt("Рост?")
// let weight = +prompt("Весь?")

// let ideal = height - 100;

// if (ideal < weight) {
//     alert(`похудейти на ${weight - ideal}`);
// } else if (ideal > weight) {
//     alert(`набери ${ideal - weight}`);
// } else if (ideal == weight) {
//     alert("ваш рост идеальный");
// } else {
//     alert("error")
// }

// let n1 = +prompt("Число?")
// let n2 = +prompt("Второе число?")
// let n3 = prompt("Операция")


// if(n3=='+'){
//     alert(n1+n2)
// }
// else if(n3=='-'){
//     alert(n1-n2)
// }
// else if(n3=='/'){
//     alert(n1/n2)
// }
// else if(n3=='*'){
//     alert(n1*n2)
// }else{
//     alert("error")
// }

// let n1 = +prompt("Число?")
// if (n1 % 2 == 0) {
//     alert("честный")
// }
// else if (n1 % 2 == 1) {
//     alert("нечестной")
// } else (
//     alert("error")
// )

// let codecity = +prompt("Код города?")
// let minetes = +prompt("Длительность")
// if (codecity == 423) {
//     alert(`ваш город владивосток\nсчет:${minetes * 3.5}`)
// } else if (codecity == 495) {
//     alert(`ваш город москва\nсчет:${minetes * 1.2}`)
// } else if (codecity == 815) {
//     alert(`ваш город мурминск\nсчет:${minetes * 1.8}`)
// } else if (codecity == 846) {
//     alert(`ваш город самара\nсчет:${minetes * 2.4}`)
// } else {
//     alert("error")
// }

// let n1 = +prompt("число?")
// if (n1 % 2 == 0 && n1 > 0) {
//     alert("четное,положительный")
// } else if (n1 % 2 == 0 && n1 < 0) {
//     alert("четное,отрищ")
// } else if (n1 % 2 == 1 || n1 > 1) {
//     alert("четное,положительный")
// } else if (n1 % 2 == 1 || n1 < 1) {
//     alert("четное,отрищ")
// } else {
//     alert("error")
// }

// let n1 = +prompt("Время")
// if (n1 >= 6 && n1 <= 12) {
//     alert("доброе утро")
// } else if (n1 >= 13 && n1 <= 18) {
//     alert("добрый день")
// } else if (n1 <= 24 && n1 >= 1) {
//     alert("добрый ночи")
// } else {
//     alert("ошибка")
// }

// let i = 0;
// while (i <= 100) {
//     if (i % 2 == 0 && i > 0
//     )
//         alert(i)
//     console.log(i)
//     i++;
// }

// let sum = ''
// let i = 1
// while (i <=10) {
//     sum+=`5*${i}=${5*i}\n`
//     i++
// }
// alert(sum)

// let name1 = "";
// let name2 = "";
// let pass1 = "";
// let pass2 = "";
// while (true) {
//     let mune = +prompt("1)Auth\n2)login\n3)log out");
//     if (mune == 1) {
//         name1 = prompt("your name?");
//         pass1 = prompt("your password?");

//         if (!name1 || !pass1) {
//             alert("empty data!!!");
//             continue;
//         }      

//         alert("normal data");
//     }
//     else if (mune == 2) {
//         name2 = prompt("your name?");
//         pass2 = prompt("your password?");

//         if (name1 == name2 && pass1 == pass2) {
//             alert("success");

//             while (true) {
//                 let menu2 = +prompt(`1)мой данные\n2)выйти\n3)удалить аккаунт`)
//                 if (menu2 == 1) {
//                     alert(`имя ${name1}\nпароль;${pass1}`);
//                 } else if (menu2 == 2) {
//                     alert("вы вышли из системы")
//                     break;

//                 } else if (menu2 == 3) {
//                     let conf = confirm("хотите удалить аккаунт?");
//                     if (conf) {
//                         name1 = "";
//                         pass1 = "";
//                         name2 = "";
//                         pass2 = "";
//                         break;
//                     } else {
//                         alert("отменено")
//                     }
//                 }
//             }
//         } else {
//             alert("error");
//         }
//     }
//     else if (mune == 3) {
//         alert("пока");
//         break;
//     } else {
//         alert("error");
//     }
// }

// let sum = 1
// let value = +prompt('число');
// for (let i = 1; i <= value; i++) {
//     sum *= i;
// }
// alert(`факториал число${sum} это${value}`)

// let result = "" // призентация
// let word = prompt("")
// for (let i = word.length - 1; i >= 0; i--) {
//     result += word[i]
// }
// if (word == result) {
//     alert(`${word} это полиндиром`);
// } else (
//     alert(`${word}  это неполиндиром`)
// )

// let wallet = 2000;
// let history = "";
// let total = 0;

// while (true) {
//     let menu = +prompt("1)Магазин\n2)История и счет\n3)Очистить историю");
//     if (menu == 1) {
//         let shop = +prompt("1)Cola 80\n2)Сэндвич 100\n3)Fanta 70");
//         if (shop == 1) {
//             let count = +prompt("сколько штук?");

//             if (count * 80 > wallet) {
//                 alert("не хватает денег");
//                 continue;
//             }

//             total += count * 80;
//             history += `Cola ${count}шт\n`;
//             wallet -= total;

//             alert('куплено!')
//         } else if (shop == 2) {
//             let count = +prompt("сколько штук?");

//             if (count * 100 > wallet) {
//                 alert("не хватает денег");
//                 continue;
//             }

//             total += count * 100;
//             history += `Сэндвич ${count}шт\n`;
//             wallet -= total;
//             alert('куплено!')

//         } else if (shop == 3) {
//             let count = +prompt("сколько штук?");

//             if (count * 70 > wallet) {
//                 alert("не хватает денег");
//                 continue;
//             }

//             total += count * 70;
//             history += `Fanta ${count}шт\n`;
//             wallet -= total;

//             alert('куплено!')

//         }
//     } else if (menu == 2) {
//         history ? alert(`Ваша история:\n${history}\nСчет:${total}\nОстаток:${wallet}`) : alert('ваша история пуста')
//     } else if (menu == 3) {
//         if (history) {
//             let = conf = confirm("хотите почистить история?");
//             if (conf) {
//                 history = "";
//                 alert("очищено")
//             } else {
//                 alert("отключено")
//             }
//         } else {
//             alert("пусто")
//         }
//     }
// }

// let wallet = 2000;
// let history = "";
// let total = 0;
// let isMilk = false
// let isBread = false


// while (true) {
//     let menu = +prompt('1)Список\n2)Магазин\n3)История')
//     if (menu == 1) {
//         alert(`${isMilk ? 'Молоко' + "✅" : "Молоко"}\n${isBread ? 'Хлеб' + "✅" : "Хлеб"}`);
//     } else if (menu == 2) {
//         let shop = +prompt(`1)Молоко\n2Хлеб\n3чай`)
//         if (shop == 1) {
//             let count = +prompt("сколько штук?")

//             if (count <= 0) {
//                 alert("нужно купить больше");
//                 continue;
//             }
//             if (count * 55 > wallet) {
//                 alert("не хватает денег");
//                 continue;
//             }
//             total += count * 55;
//             isMilk = true
//             history += `Молоко ${count}шт\n`;
//             wallet -= total;
//             alert('куплено!')
//         }
//         if (shop == 2) {
//             let count = +prompt("сколько штук?")
//             if (count <= 0) {
//                 alert("нужно купить больше");
//                 continue;
//             }
//             if (count * 35 > wallet) {
//                 alert("не хватает денег");
//                 continue;
//             }
//             total += count * 35;
//             isBread = true
//             history += `Хлеб ${count}шт\n`;
//             wallet -= total;
//             alert('куплено!')
//         }
//         if (shop == 3) {
//             let count = +prompt("сколько штук?")
//                         if(!isMilk||!isBread){
//                 alert("сначала купи либо хлеб либо молоко")
//                 continue;
//             }
//             if (count <= 0) {
//                 alert("нужно купить больше");
//                 continue;
//             }
//             if (count * 100 > wallet) {
//                 alert("не хватает денег");
//                 continue;
//             }
//             total += count * 100;
//             history += `чай ${count}шт\n`;
//             wallet -= total;
//             alert('куплено!')
//         }
//     } else if (menu == 3) {
//         history ? alert(`Ваша история:\n${history}\nСчет:${total}\nОстаток:${wallet}`) : alert('ваша история пуста')

//     }
// }

// let a = prompt('какая столица Кыргызстана\n1)манас\n2)ош\n3)бишкек')
// let ball = 0
// switch (a) {
//     case "3":
//     case "бишкек":
//     case "Бишкек":
//         alert("+1 балл")
//         console.log("првавильно");
//         ball++;
//         break;

//     default:
//         alert("неправильно");
// }
// let a1 = prompt("какая самая длинная река? \n1)ак бура\n2)нарын\n3)чу")
// switch (a1) {
//     case "2":
//     case "нарын":
//     case "Нарын":
//         alert("+1 балл")
//         console.log("првавильно");
//         ball++;
//         break;

//     default:
//         alert("неправильно");
// }
// alert("твои баллы:" + ball)

// let total = 0
// let history = ''
// let cart = ""
// let wallet = 3000;

// while (true) {
//     let menu = +prompt('1)Магазин\n2Корзина\n3История\n4)Выйти')
//     if (menu == 1) {
//         let shop = +prompt('1)чай70\n2)кофе100\n3)молоко55\n4)краб150')
//         if (shop == 1) {
//             let count = +prompt("сколько штук")
//             total += count * 70;
//             cart += `чай ${count}шт\n`
//             alert("добавлено в корзину!")

//             if (!count) {
//                 alert("нужно купить больше")
//                 continue;
//             }

//         }
//         else if (shop == 2) {
//             let count = +prompt("сколько штук")

//             if (count <= 0) {
//                 alert("нужно купить больше")
//                 continue;
//             }
//             total += count * 100;
//             cart += `кофе ${count}шт\n`
//             alert("добавлено в корзину!")
//         }
//         else if (shop == 3) {
//             let count = +prompt("сколько штук")

//             if (count <= 0) {
//                 alert("нужно купить больше")
//                 continue;
//             }
//             total += count * 55;
//             cart += `молоко ${count}шт\n`
//             alert("добавлено в корзину!")
//         }
//         else if (shop == 4) {
//             let count = +prompt("сколько штук")

//             if (count <= 0) {
//                 alert("нужно купить больше")
//                 continue;
//             }
//             total += count * 150;
//             cart += `краб ${count}шт\n`
//             alert("добавлено в корзину!")
//         }
//     }
//     else if (menu == 2) {
//         let cartThings = `ваша корзина:\n${cart}\n`;
//         if (cart) {
//             let choice = +prompt(`${cartThings}1)очистить\n2)купить`)
//             if (choice == 1) {
//                 cart = ""
//                 alert("очищено")
//             } else if (choice == 2) {
//                 if (wallet >= total) {
//                     wallet -= total;

//                     history += cart;
//                     cart = ""
//                     alert("куплено")
//                 } else {
//                     alert("не хвататет денег")
//                 }
//             }
//             else {
//                 alert("пусто")
//             }
//         }
//     }
//     else if (menu == 3) {
//         alert(history ? `ваша история:\n${history}\n$счет:${total}\nОстаток:${wallet}`
//             : "пусто"
//         )
//     }
//     else if (menu == 4) {
//         if (history) {
//             let = conf = confirm("хотите почистить история?");
//             if (conf) {
//                 history = "";
//                 alert("очищено")
//             } else {
//                 alert("отключено")
//             }
//         } else {
//             alert("пусто")
//         }
//     }
// }

// function getTotalWithDiscount(total,discount){
//     if(
// !total||!discount
//     ){
//         return "даннные не написаны!!!"
//     }
//     return total-((total*discount)/100)
// }
// getTotalWithDiscount(1000,5)

// function gettotal(num,stepin){
//          if(!num||!stepin){
//         return "даннные не написаны!!!"
//     } ;
//     return num**stepin;
// }
// console.log(gettotal(5,2));


// function gettotal(num, stepin=5) {
//     if (!num || !stepin) {
//         return "даннные не написаны!!!"
//     }
//         {
//             return num ** stepin
//         }
// }
// console.log(gettotal(5));

// function getlastchar(str) {
//     if(str.length===0) return "";//обрабаотка пустой
//     return str[str.length-1];
// }        
// console.log(getlastchar("мама"))//возвращает последний символ строки

// function repeatword(count, word) {
//     for (let i = 0; i < count; i++) {
//         console.log(word)
//     }
// }
// repeatword(3, "word")

// function isposttive(num){
//     return num>0
// }
// console.log(isposttive(-5))

// function calc(a, b, operator) {
//     switch (operator) {
//         case "+": return a + b;
//         case "-": return a - b;
//         case "*": return a * b;
//         case "/":
//             return b !== 0 ? a / b : "ошибка деление на ноль";
//         default: return "не известный оператор "
//     }
// }
// console.log(calc(5, 10, "+"))

// function checkpassword(password){
//     return password.length>6;
// }
// console.log(checkpassword("123345"))

// function getLastChar(abror) {
//     if (!abror) return "ничего не передано!";

//     let lastLetter = str.length - 1;

//     return str[lastLetter];
// }

// function repeatWord(word, count) {
//     let result = "";
//     if (!word || !count) return "ничего не передано!";

//     for (let i = 0; i < count; i++) {
//         result += `${word}\n`;
//     }

//     return result;
// }

// console.log(repeatWord("Abror", '3'));


// function checkPassword(password) {
//     if (!password) return "ничего не передано!";

//     // let len=password.length

//     if (password.length > 6) {
//         return 'true'
//     }

//     return 'false'
// }


// let total = 0
// let history = ''
// let cart = []
// let wallet = 3000
// let name1 = ''
// let name2 = ''
// let pass1 = ''
// let pass2 = ''
// let isDiscount = false
// let islogin = false
// function auth(name, pass) {
//     // pass2 был длиннее 6ти
//     if (!name || !pass) {
//         return "данные не переданы"
//     }
//     if (pass.lenght < 6) {
//         return "пароль должен быть длинне чем 6";
//     }
//     name1 = name;
//     pass1 = pass;
//     return "успешно регистрация"
// }

// console.log(auth('Abror', "1211234"))

// function login(namelogin, passlogin) {
//     if (!namelogin || !passlogin) {
//         return "данные не переданы"
//     }
//     name2 = namelogin;
//     pass2 = passlogin;
//     if (name1 == name2 && pass1 == pass2) {
//         islogin = true
//         return "login норм"
//     }
//     return "неверный логин или пароль"
//     // pass2 был длиннее 6ти
// }

// console.log(login('Abror', "1211234"))
// function myProfile() {
//     if (!islogin) return "вы не зареганы"
//     return `имя:${name1}\nпароль:${pass1}\nбаланс:${wallet}`
//     // history wallet name password
// }
// console.log(myProfile())

// function buySomething(productName, productPrice, count) {
//     if (!productName || !productPrice || !count) {
//         return "данные не корректны";
//     }

//     if (productPrice * count > wallet) {
//         return "вы бомж";
//     }

//     if (productPrice * count > 2000) {
//         total += productPrice * count - ((productPrice * count) * 20) / 100;
//         wallet -= productPrice * count - ((productPrice * count) * 20) / 100;
//         history += `${productName} -${count} шт\n;`
//         return "куплено и скидка 20%";
//     }

//     total += productPrice * count;
//     wallet -= productPrice * count;
//     history += `${productName}-${count} шт\n;`
//     return "куплено";
// }
// function getTotal() {
//     return total;
//     // total
// }

// function getHistory() {
//     return history;
//     // history
// }
// function addToCart(productName, productPrice, count) {
//     if (!productName || !productPrice || !count) {
//         return "данные не корректны"
//     }
//     cart.push({ productName, productPrice, count })
//     return "добавлено в корзину"
// }
// function buyThingsFromCart(conf) {
//     if (!conf) {
//         return "корзина отиенена"
//     }
//     if (cart.length === 0) {
//         return "корзина пустая"
//     }
//     let sum = 0
//     for (let i = 0; i < cart.length; i++) {
//         sum += cart[i].productPrice * cart[i].count
//     }
//     if (sum > wallet) {
//         return "не хватает денег"
//     }

//     if (sum > 2000) {
//         sum = sum - (sum * 20) / 100
//         isDiscount = true
//     }

//     for (let i = 0; i < cart.length; i++) {
//         `history += ${cart[i].productName} - ${cart[i].count} шт\n`
//     }

//     total += sum
//     wallet -= sum
//     cart = []

//     return "все товары куплены"
// }

// buyThingsFromCart(true)
// addToCart("Milk", 500, 2)
// addToCart("Bread", 300, 3)
// console.log(buyThingsFromCart(true))
// console.log(getTotal())
// console.log(getHistory())

// let age = prompt("Сколько Вам лет?", 18);

// let welcome;

// if (age < 18) {

//   welcome = function() {
//     alert("Привет!");
//   };

// } else {

//   welcome = function() {
//     alert("Здравствуйте!");
//   };

// }

// welcome(); // теперь всё в порядке

// function checkAge(age) {
//   if (age >= 18) {
//     return true;
//   } else {
//     return confirm('А родители разрешили?');
//   }
// }

// let age = prompt('Сколько вам лет?', 18);

// if ( checkAge(age) ) {
//   alert( 'Доступ получен' );
// } else {
//   alert( 'Доступ закрыт' );
// }

// function loop(f, b, c) {
//   let square = "";

//   for (let i = 0; i < 10; i++) {
//     let tr = "";

//     for (let a = 0; a < 10; a++) {
//       if (i === a) {
//         tr += `${f}`;
//       } else if (i - a > 0) {
//         tr += `${b}`;
//       } else {
//         tr += `${c}`;
//       }
//     }

//     square += "\n" + tr;
//   }

//   console.log(square);
// }

// loop('f', 'b', 'c');   

// let history = ""
// let total = 0;
// let wallet = 3000;

// function main() {
//   while (true) {
//     let menu = +prompt("1)Cafe\n2)History\n3)Exit");
//     if (menu == 1) {
//       cafe();
//     } else if (menu == 2) {
//       historyList();
//     } else if (menu == 3) {
//       break;
//     }
//   }
// }

// function cafe() {
//   while (true) {
//     let menu = +prompt("1)Лагман 320\n2)Бифштекс 200 \n3)чай100\n4)Назад");
//     if (menu == 4) {
//       return;
//     }
//     if (menu == 1) {
//       let count = +prompt('сколько штук?')
//       if (count * 320 > wallet) {
//         alert('не достаточно средств')
//         continue
//       }

//       let confAdds = confirm('хотите добавки?')
//       if (confAdds) {
//         let menu = +prompt("1)острый соус20\n2)nайран100\n3)свежий салат100\n4назад");
//         if (menu == 4) {
//           continue;
//         }
//         if (menu == 1) {
//           let count = +prompt('сколько штук?')
//           if (count * 20 > wallet) {
//             alert('не достаточно средств')
//             continue;
//           }
//         }
//         if (menu == 4) {
//           return;
//         }
//       } назад
//     }
//     if (menu == 2) {
//       let count = +prompt("сколько штук")
//       if (count * 200 > wallet) {
//         alert("недостаточно средств")
//         continue;
//       }
//       let confAdds = confirm('хотите добавки?')
//       if (confAdds) {
//         let menu = +prompt("1)острый соус20\n2)nайран100\n3)свежий салат100\n4назад");
//         if (menu == 1) {
//           let count = +prompt('сколько штук?')
//           if (count * 20 > wallet) {
//             alert('не достаточно средств')
//             continue;
//           }
//         }
//         if (menu == 4) {
//           return;
//         }
//       }
//     }
//     if (menu == 3) {
//       let count = +prompt('сколько штук?')
//       if (count * 100 > wallet) {
//         alert('не достаточно средств')
//         continue;
//       }
//       let confAdds = confirm('хотите добавки?')
//       if (confAdds) {
//         let menu = +prompt("1)острый соус20\n2)nайран100\n3)свежий салат100\n4назад");
//         if (menu == 1) {
//           let count = +prompt('сколько штук?')
//           if (count * 20 > wallet) {
//             alert('не достаточно средств')
//             continue;
//           }
//         }
//         if (menu == 4) {
//           return;
//         }
//       }
//     }
//   }
// }

// function historyList() {
//   history(history||"история пустая")

// }
// main()

// function weekday(day, manth, year) {
//   let ourdays = 0
//   for (i = 1; i + year; ++i) {
//     if (year %4==0){ 
//     }
//   }
// }

// weekday((366, 2, 366))