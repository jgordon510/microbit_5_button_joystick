// Test file for joystick extension
// This demonstrates basic usage of the extension

// Create a joystick instance
let testJoystick = joystick.create(
    DigitalPin.P0,   // up
    DigitalPin.P1,   // down
    DigitalPin.P2,   // left
    DigitalPin.P8,   // right
    DigitalPin.P12   // center
)

// Test: Display arrow based on joystick direction
basic.forever(function () {
    basic.clearScreen()
    
    // Check each button and display corresponding arrow
    if (testJoystick.isPressed(joystick.JoystickButton.Up)) {
        basic.showArrow(ArrowNames.North)
    } else if (testJoystick.isPressed(joystick.JoystickButton.Down)) {
        basic.showArrow(ArrowNames.South)
    } else if (testJoystick.isPressed(joystick.JoystickButton.Left)) {
        basic.showArrow(ArrowNames.West)
    } else if (testJoystick.isPressed(joystick.JoystickButton.Right)) {
        basic.showArrow(ArrowNames.East)
    } else if (testJoystick.isPressed(joystick.JoystickButton.Center)) {
        basic.showIcon(IconNames.SmallDiamond)
    }
})

// Test: Event handlers for center button
testJoystick.onButtonPressed(joystick.JoystickButton.Center, function () {
    music.playTone(262, music.beat(BeatFraction.Eighth))
})

testJoystick.onButtonReleased(joystick.JoystickButton.Center, function () {
    music.playTone(523, music.beat(BeatFraction.Eighth))
})

// Test: Display X and Y values
input.onButtonPressed(Button.A, function () {
    let x = testJoystick.getX()
    let y = testJoystick.getY()
    basic.showString("X:" + x + " Y:" + y)
})
