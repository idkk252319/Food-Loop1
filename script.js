let formHTML = document.getElementById('formid')
let closemessage = document.getElementById('closemessage')
let messageHTML = document.getElementById('message')
let submitHTML = document.getElementById('submit')
let formPANTRY = document.getElementById('form1')
let containerPANTRY = document.getElementById('pantry')

const menuToggle = document.querySelector('.menu-toggle')
const navMenu = document.querySelector('header nav')

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open')
        menuToggle.setAttribute('aria-expanded', isOpen)
        menuToggle.textContent = isOpen ? '✕' : '☰'
    })
}

const preloader = document.getElementById('preloader')

if (preloader) {
    const hidePreloader = () => preloader.classList.add('done')
    window.addEventListener('load', hidePreloader)
}

let search = document.getElementById('button1')

if (search) {
    search.addEventListener('click', searchRecipes)
}

async function searchRecipes(event) {

    event.preventDefault()

    let searchINPUT = document.getElementById('searchbar').value

    let search = window.encodeURIComponent(searchINPUT)

    let urls = [
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${search}`,
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${search}`,
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${search}`,
    ]

    let responses = await Promise.all(
        urls.map(url => fetch(url))
    )

    let results = await Promise.all(
        responses.map(response => response.json())
    )

    console.log(results)


    let allMeals = results.flatMap(result => result.meals || [])

    let uniqueMeals = [
        ...new Map(allMeals.map(meal => [meal.idMeal, meal])).values()
    ]

    let containerRecipes = document.getElementById('recipes')

    containerRecipes.innerHTML = ""

    uniqueMeals.forEach((meal) => {
        let recipeDiv = document.createElement('div')
        recipeDiv.classList.add('recipe1')

        recipeDiv.innerHTML = `
        <h4>${meal.strMeal}</h4>
        <img src="${meal.strMealThumb}">
        <h4>Origin: ${meal.strArea}</h4>
    `

        containerRecipes.appendChild(recipeDiv)
    })

}

let APIKey = "mrLWgkDm7BbhpQr8QmNzRbrd6zMrJDK7RpbghghQ"
let containerNutrition = document.getElementById('nutritionrep')
let searchbutton = document.getElementById('button2')

if (searchbutton) {
    searchbutton.addEventListener('click', searchNutrition)
}

async function searchNutrition(event) {
    event.preventDefault()

    let searchinput = document.getElementById('searchbar1').value

    let search1 = window.encodeURIComponent(searchinput)
    let url = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${APIKey}&query=${search1}`

    try {
        let response = await fetch(url)

        if (!response.ok) {
            throw new Error('Something went wrong. Retry')
        }

        let data = await response.json()

        console.log(data.foods)

        displayNutrition(data.foods || [])
    } catch (error) {
        console.log(error)
    }
}


function getNutrient(food, nutrientName) {
    let nutrient = food.foodNutrients.find(
        item => item.nutrientName === nutrientName
    )

    return nutrient ? nutrient.value : "N/A"
}

function displayNutrition(foods) {
    containerNutrition.innerHTML = ''

    if (foods.length === 0) {
        containerNutrition.textContent = "No foods found."
        return
    }

    foods.forEach((food) => {
        let card = document.createElement('div')

        card.classList.add('nutritioncard')

        let calories = getNutrient(food, 'Energy')
        let protein = getNutrient(food, 'Protien')
        let carbs = getNutrient(food, 'Carbohydrate, by difference')
        let fats = getNutrient(food, 'Total lipid (fat)')

        card.innerHTML += `
        <h2></h2>
        <p>Calories: ${calories} kcal</p>
        <p>Protien: ${protein} g</p>
        <p>Carbohydrates: ${carbs} g</p>
        <p>Fat: ${fats} g</p>
    `

        card.querySelector('h2').textContent = food.description

        containerNutrition.appendChild(card)
    })
}



if (submitHTML) {
    submitHTML.addEventListener('click', () => {
        messageHTML.classList.remove('hidden')
    })
}

if (closemessage) {
    closemessage.addEventListener('click', () => {
        messageHTML.classList.add('hidden')
    })
}

let donationList = JSON.parse(localStorage.getItem('donation')) || []

donationList.forEach((donation) => {
    displayDonations(donation)
})

let points = Number(localStorage.getItem('points')) || 0
document.getElementById('points').textContent = points + " points"

if (formHTML) {
    formHTML.addEventListener('submit', (event) => {
        event.preventDefault()

        let donation = {
            id: new Date().getTime(),
            title: event.target.elements.titleinput.value.toUpperCase(),
            quantity: event.target.elements.quantityinput.value,
            location: event.target.elements.locationinput.value,
            expiration: event.target.elements.expirationinput.value,
            number: event.target.elements.numberinput.value,
        }

        donationList.push(donation)
        localStorage.setItem('donation', JSON.stringify(donationList))
        points += 1
        localStorage.setItem('points', points)
        document.getElementById('points').textContent = points + " points"
        displayDonations(donation)
        formHTML.reset()
    })
}

function displayDonations(donation) {
    let listHTML = document.getElementById('scrolling')

    if (!listHTML) {
        return
    }

    listHTML.innerHTML += `
        <div class="donationn2">
            <h4 class="title3">${donation.title}</h4>
        <div class="swithe">
            <p>${donation.quantity}</p>
            <p>${donation.expiration}</p>
        </div>
        <h5 class="locale">${donation.location}</h5>
        </div>
        `

}
let donationsContainer = document.getElementById('donations2')

console.log(donationList)
console.log(donationsContainer)

if (donationsContainer) {
    donationList.forEach((donation) => {
        donationsContainer.innerHTML += `
        <div class="donationn">
            <h2>${donation.title}</h2>
            <div class="expiration-serving">
                <p>${donation.quantity}</p>
                <p>${donation.expiration}</p>
            </div>
            <h4>${donation.location}</h4>
            <button>Contact ${donation.number}</button>
        </div>
        `
    })
}

foodList = JSON.parse(localStorage.getItem('food')) || []


if (formPANTRY) {
    formPANTRY.addEventListener('submit', (event) => {
        event.preventDefault()


        let food = {
            id: new Date().getTime(),
            title: event.target.elements.nameinput.value.toUpperCase(),
            quantity: event.target.elements.quantityinput.value,
            date: event.target.elements.expirationinput.value,
        }

        foodList.push(food)
        localStorage.setItem('food', JSON.stringify(foodList))
        displayFood(food)

        formPANTRY.reset()
    })
}

function timeLeft(date) {

    let today = new Date()
    today.setHours(0, 0, 0, 0)

    let expiry = new Date(date)
    expiry.setHours(0, 0, 0, 0)

    let difference = expiry - today

    return Math.ceil(difference / (1000 * 60 * 60 * 24))

}


if (containerPANTRY) {
    function displayFood(food) {

        let daysLeft = timeLeft(food.date)

        let expirymessage

        if (daysLeft < 0) {
            expirymessage = "Expired."
        } else if (daysLeft === 0) {
            expirymessage = "Expires today"
        } else if (daysLeft === 1) {
            expirymessage = "1 Day left to expire"
        } else if (daysLeft > 10) {
            expirymessage = food.date
        } else {
            expirymessage = `${daysLeft} days left to expire.`
        }


        containerPANTRY.innerHTML += `
    <div class="fooditem">
        <h4>${food.title}</h4>
        <p>${food.quantity}</p>
        <p id="expiry">${expirymessage}</p>
    </div>
`

    }

    foodList.forEach(displayFood)


}
