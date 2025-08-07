const menuArray = [
    {
        name: "Pizza",
        ingredients: ["pepperoni", "mushrom", "mozarella"],
        id: 0,
        price: 14,
        emoji: '&#127829'
    },
    {
        name: "Hamburger",
        ingredients: ["beef", "cheese", "lettuce"],
        price: 12,
        emoji: "&#127828",
        id: 1
    },
        {
        name: "Beer",
        ingredients: ["grain, hops, yeast, water"],
        price: 12,
        emoji: "&#127866",
        id: 2
    }
]

//Elements variable

const menuSection = document.getElementById("menu-section")
const orderSection = document.getElementById("order-section")
let orderRendering = document.getElementById('order-rendering')
let totalPrice = document.getElementById('total-price')
const completeBtn = document.getElementById('complete-btn')
const cardModal = document.getElementById('card-modal')

const payBtn = document.getElementById('pay-btn')
const paymentForm = document.getElementById('payment-form')

//Working variables 

totalPrice.classList.remove('border')

let priceCounter = 0

//To push items to the cart

menuSection.addEventListener('click', (e) =>{
 
                
                let targetOrderObject =  menuArray.filter((order)=>{
                return order.id == e.target.id
                    })[0]
           
                let {name, ingredients, id, price, emoji} = targetOrderObject
                
                orderRendering.innerHTML += `
                <div id="order-info">
                    <div> ${name} </div> 
                    <div id="remove-${id}"" class="remove-btn"> Remove </div> 
                    <div> $${price} <div>
                <div> 
                `
                priceCounter += targetOrderObject.price
                totalPrice.innerHTML = `
                <div> Total price:  </div>
                <div> $${priceCounter} </div>`

                totalPrice.classList.add('border')

                if(e.target.id) {
                    completeBtn.disabled = false
                    completeBtn.classList.add('activ')
                }
                
    })

    //To show items in the cart

    orderRendering.addEventListener("click", (e)=>{

        document.getElementById(e.target.id).parentElement.remove()

        if (e.target.id === "remove-0") {
            priceCounter -= 14
        } else {
            priceCounter -= 12
        }
        totalPrice.innerHTML = `
            <div> Total Price: </div> 
            <div> $${priceCounter} </div>
        `

        if(priceCounter ===0) {
            completeBtn.disabled = true
            completeBtn.classList.remove('activ')
        }
    })

    //To complete an order and show card modal

    completeBtn.addEventListener('click', ()=>{
        
        cardModal.classList.add('visible')
    })



    paymentForm.addEventListener('submit', (e)=>{
        e.preventDefault()
        
        const clientsData = new FormData(paymentForm)
        const name = clientsData.get('clients-name')
        
        orderSection.innerHTML = `
        <div> Thanks  ${name}! Your order is on its way! </div>
        `
        orderSection.classList.add('green-block')
        cardModal.classList.remove('visible')
    })

//To render menu on display

function getMenuHtml() {
    let menuHtml = ''

    menuArray.forEach((item)=>{
        menuHtml +=`
                <div class="menu-items">

                   <i class="item"> ${item.emoji} </i>
                   
                    <div class="item text"> 
                        <p class="bold-text"> ${item.name} </p> 
                        <p> ${item.ingredients} </p>
                        <p class="bold-text"> $${item.price} </p>
                    </div>

                    <div  class="add-btn item" id="${item.id}"> + </div>
                </div>
        `
    })
    return menuHtml
    }


    function render() { 
    document.getElementById("menu-section").innerHTML = getMenuHtml()
    }

    render()

    