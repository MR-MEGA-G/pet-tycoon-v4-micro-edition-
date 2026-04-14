let money = 100
let selectedEgg = 1
let viewIndex = 0
let rand = 0

let basicEggs = 0
let rareEggs = 0
let mythicEggs = 0

let dogs = 0
let cats = 0
let rabbits = 0
let foxes = 0
let pandas = 0
let lions = 0
let tigers = 0
let owls = 0
let dragons = 0
let phoenix = 0

basic.showIcon(IconNames.Happy)

// 💰 Passive income
basic.forever(function () {
    basic.pause(5000)
    money += dogs
    money += cats
    money += rabbits * 2
    money += foxes * 3
    money += pandas * 4
    money += lions * 6
    money += tigers * 8
    money += owls * 10
    money += dragons * 15
    money += phoenix * 25
})

// 🅰️ Change egg
input.onButtonPressed(Button.A, function () {
    selectedEgg += 1
    if (selectedEgg > 3) selectedEgg = 1

    if (selectedEgg == 1) basic.showString("B")
    else if (selectedEgg == 2) basic.showString("R")
    else basic.showString("M")
})

// 🅰️🅱️ Buy egg
input.onButtonPressed(Button.AB, function () {
    if (selectedEgg == 1 && money >= 30) {
        money -= 30
        basicEggs++
        basic.showIcon(IconNames.Yes)
    } else if (selectedEgg == 2 && money >= 75) {
        money -= 75
        rareEggs++
        basic.showIcon(IconNames.Yes)
    } else if (selectedEgg == 3 && money >= 150) {
        money -= 150
        mythicEggs++
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})

// 🤝 Hatch
input.onGesture(Gesture.Shake, function () {

    if (selectedEgg == 1 && basicEggs > 0) {
        rand = randint(1, 100)
        if (rand <= 33) dogs++
        else if (rand <= 66) cats++
        else rabbits++
        basicEggs--
    }

    if (selectedEgg == 2 && rareEggs > 0) {
        rand = randint(1, 100)
        if (rand <= 40) foxes++
        else if (rand <= 85) pandas++
        else lions++
        rareEggs--
    }

    if (selectedEgg == 3 && mythicEggs > 0) {
        rand = randint(1, 100)
        if (rand <= 30) tigers++
        else if (rand <= 55) owls++
        else if (rand <= 75) pandas++
        else if (rand <= 85) lions++
        else if (rand <= 95) dragons++
        else phoenix++
        mythicEggs--
    }

    basic.showIcon(IconNames.Diamond)
})

// 🅱️ View pets + eggs
input.onButtonPressed(Button.B, function () {
    viewIndex++
    if (viewIndex > 13) viewIndex = 1

    if (viewIndex == 1) basic.showNumber(dogs)
    else if (viewIndex == 2) basic.showNumber(cats)
    else if (viewIndex == 3) basic.showNumber(rabbits)
    else if (viewIndex == 4) basic.showNumber(foxes)
    else if (viewIndex == 5) basic.showNumber(pandas)
    else if (viewIndex == 6) basic.showNumber(lions)
    else if (viewIndex == 7) basic.showNumber(tigers)
    else if (viewIndex == 8) basic.showNumber(owls)
    else if (viewIndex == 9) basic.showNumber(dragons)
    else if (viewIndex == 10) basic.showNumber(phoenix)
    else if (viewIndex == 11) basic.showNumber(basicEggs)
    else if (viewIndex == 12) basic.showNumber(rareEggs)
    else if (viewIndex == 13) basic.showNumber(mythicEggs)
})

// 💰 Show money
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showNumber(money)
})