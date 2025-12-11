// Example: Dot Chase Game
// Use the joystick to control a dot and collect targets

let joystick1 = joystick.create(
    DigitalPin.P0,   // up
    DigitalPin.P1,   // down
    DigitalPin.P2,   // left
    DigitalPin.P8,   // right
    DigitalPin.P12   // center
)

let playerX = 2
let playerY = 2
let targetX = 0
let targetY = 0
let score = 0
let gameSpeed = 200

// Place a new target at random position
function placeTarget() {
    targetX = randint(0, 4)
    targetY = randint(0, 4)
    // Make sure target isn't on player
    while (targetX == playerX && targetY == playerY) {
        targetX = randint(0, 4)
        targetY = randint(0, 4)
    }
}

// Initialize game
placeTarget()
basic.showNumber(3)
basic.pause(500)
basic.showNumber(2)
basic.pause(500)
basic.showNumber(1)
basic.pause(500)
basic.clearScreen()

// Game loop
basic.forever(function () {
    // Get joystick input
    let dx = joystick1.getX()
    let dy = joystick1.getY()
    
    // Update player position
    if (dx != 0 || dy != 0) {
        playerX = Math.constrain(playerX + dx, 0, 4)
        playerY = Math.constrain(playerY - dy, 0, 4)  // Invert Y for LED display
    }
    
    // Check if player caught target
    if (playerX == targetX && playerY == targetY) {
        score++
        music.playTone(523, music.beat(BeatFraction.Sixteenth))
        placeTarget()
        
        // Speed up game every 5 points
        if (score % 5 == 0) {
            gameSpeed = Math.max(gameSpeed - 20, 50)
            music.playMelody("C5 E5 G5", 120)
        }
    }
    
    // Display game state
    basic.clearScreen()
    
    // Blink the target
    if (input.runningTime() % 500 < 250) {
        led.plot(targetX, targetY)
    }
    
    // Always show player (bright)
    led.plotBrightness(playerX, playerY, 255)
    
    // Pause based on game speed
    basic.pause(gameSpeed)
})

// Center button shows score
joystick1.onButtonPressed(joystick.JoystickButton.Center, function () {
    basic.showNumber(score)
    basic.pause(1000)
})

// Reset game with A+B
input.onButtonPressed(Button.AB, function () {
    score = 0
    playerX = 2
    playerY = 2
    gameSpeed = 200
    placeTarget()
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
})
