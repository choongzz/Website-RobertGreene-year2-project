// toggle dropdown when click on books
//set a variable to get every elements with class '.toggle-dropdown'
var toggleDropdowns = document.querySelectorAll('.toggle-dropdown');

//assigns a function to each of the element
toggleDropdowns.forEach(function(toggleDropdown){

        //the fuction runs when the element is clicked
        toggleDropdown.onclick = function(){

                //set a variable to get the element with id 'book-dropdown'
                var dropdown = document.getElementById('book-dropdown');

                //if the display is block, the function changes the dispay to none, vice versa
                dropdown.style.display = dropdown.style.display == 'block' ? 'none' : 'block';      
        }
}) // can ignore this code as this's for the first page, index.html

// toggle icon menu drop down
//the icon only shows when the page is minimize
//set a varible to get element with id 'menu-icon'
var toggleIcon = document.getElementById('menu-icon');

//the fuction runs when the element is clicked
toggleIcon.onclick = function() {

        //set a variable to get element with id 'menu-dropdown'
        var dropdown = document.getElementById('menu-dropdown');

        //if the display is block, the function changes the dispay to none, vice versa
        dropdown.style.display = dropdown.style.display == 'block' ? 'none' : 'block';
}

// hide dropdown when scroll
// the funciton will runs when page scrolls
window.addEventListener('scroll',function() {

        //set a variable to get elements with id 'book-dropdown', 'menu-dropdown'
        var dropdowns = document.querySelectorAll('#book-dropdown, #menu-dropdown');

        //assigns a function to each of the element
        dropdowns.forEach(function(dropdown){
        
        //set the display of the element to none
        dropdown.style.display = 'none';
    })
})

// Js for buy.html
// function to calculate the price and amount
function changeAmount(click, increment){

        //set a variable to find the closest element with class '.num' 
        var num = click.closest('.button').querySelector('.num');

        // read the value in '.num' and convert to integer
        var amount = parseInt(num.textContent);

        //if increment is true, the amount increases when clicked, while the highest limit is 10
        if (increment && amount < 10){

                amount++;
        }

        //if increment is false, the amount decreases when clicked, while the lowest limit is 0
        else if (!increment && amount > 0){

                amount--;
        }

        //print the value of amount into '.num'
        num.textContent = amount;

        //run a function called totalAll()
        totalAll();
}

//get every elements with class '.plus' and assigns a function to each element
document.querySelectorAll('.plus').forEach(function(plus){

        //the function runs when the element is clicked
        plus.onclick = function(){

                //return true to increment in the function changeAmount()
                changeAmount(this, true);
        }
})

//get every elements with class '.minus' and assigns a function to each element
document.querySelectorAll('.minus').forEach(function(minus){

        //the function runs when the element is clicked
        minus.onclick = function(){

                //return false to increment in the function changeAmount()
                changeAmount(this, false);
        }
})

//function to sum up the total amount of books
function totalBook(){

        //set a variable and default value 0
        var bookAmount = 0;
        
        //set a variable to get all the elements with class '.num'
        var numbers = document.querySelectorAll('.num');

        //assigns a function to each element 
        numbers.forEach(function(number){

                //read the value of each element '.num' and convert to interger then add them up 
                bookAmount += parseInt(number.textContent);
        })

        return bookAmount;
}

//function to sum up the total price
function totalPrice(){

        //set a variable and default value to 0
        var grandTotal = 0;

        //set a variable to get all the elements with class '.num'
        var numbers = document.querySelectorAll('.num');

        //set a variable to get all the elements with class '.price'
        var prices = document.querySelectorAll('.price');

        //use for loop to read down the price and amount for each book
        for(var i = 0; i < numbers.length; i++){

                //set a varisble to get all the value in '.num' and convert into string
                var number = parseInt(numbers[i].textContent);

                //set a variable to get all the value in '.price' and convert into float, also take out the € sign
                var price = parseFloat(prices[i].textContent.replace('€',''));

                //let the amount multiply the price and add all up
                grandTotal += number * price;
        }
        
        return grandTotal;
}

//function to print the total amount of books and prices
function totalAll(){

        //print the result from the function totalBook() into element 'book-amount'
        document.getElementById('book-amount').textContent = totalBook();

        //print the result from the function totalprice() into element 'book-price', and set the decimal place to 2
        document.getElementById('book-price').textContent = totalPrice().toFixed(2);
}

//function for '#book-link'
//set a variable to get all the elements with class '.link-hover'
var links = document.querySelectorAll('.link-hover')

//assigns a function to each element
links.forEach(function(link){

        //the funtion runs when hover over it
        link.addEventListener('mouseenter', function(){

                //set the display to none
                link.style.display = 'none';

                //set the display of its element beside to inline-block
                link.nextElementSibling.style.display = 'inline-block';
        })

        //the funtion runs when the cursor leaves
        link.addEventListener('mouseleave', function(){

                //set the display to inline-block
                link.style.display = 'inline-block';

                //set the display of its element beside to none
                link.nextElementSibling.style.display = 'none';
        })
})



