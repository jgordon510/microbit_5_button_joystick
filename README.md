# 5-Button Digital Joystick Extension for micro:bit

This extension provides support for 5-button digital joysticks with the micro:bit.

## Features

- Create a joystick object by specifying the pins for each button
- Check if any button is currently pressed
- Get X and Y axis values based on button presses
- Event handlers for button press and release

## Usage

### Creating a Joystick

Use the "create joystick" block to initialize a new joystick. You need to specify which pin each button is connected to:

```blocks
let myJoystick = joystick.create(
    DigitalPin.P0,  // up
    DigitalPin.P1,  // down
    DigitalPin.P2,  // left
    DigitalPin.P8,  // right
    DigitalPin.P12  // center
)
```

### Checking Button States

You can check if a specific button is pressed:

```blocks
if (myJoystick.isPressed(joystick.JoystickButton.Up)) {
    // Do something when up is pressed
}
```

### Getting Axis Values

Get normalized axis values (-1, 0, or 1):

```blocks
let x = myJoystick.getX()  // -1 for left, 0 for center, 1 for right
let y = myJoystick.getY()  // -1 for down, 0 for center, 1 for up
```

### Event Handlers

React to button press and release events:

```blocks
myJoystick.onButtonPressed(joystick.JoystickButton.Center, function () {
    // Do something when center button is pressed
})

myJoystick.onButtonReleased(joystick.JoystickButton.Center, function () {
    // Do something when center button is released
})
```

## Hardware Setup

This extension assumes your joystick buttons:
- Connect to ground when pressed
- Are normally open (not pressed = high signal)
- The extension automatically enables internal pull-up resistors

Typical wiring:
- One side of each button to GND
- Other side of each button to the designated micro:bit pin
- No external pull-up resistors needed

## Example: Simple Game Control

```blocks
let myJoystick = joystick.create(
    DigitalPin.P0,
    DigitalPin.P1,
    DigitalPin.P2,
    DigitalPin.P8,
    DigitalPin.P12
)

let playerX = 2
let playerY = 2

basic.forever(function () {
    // Clear display
    basic.clearScreen()
    
    // Update position based on joystick
    let x = myJoystick.getX()
    let y = myJoystick.getY()
    
    playerX = Math.constrain(playerX + x, 0, 4)
    playerY = Math.constrain(playerY - y, 0, 4)  // Invert Y for display
    
    // Draw player
    led.plot(playerX, playerY)
    
    // Check for center button
    if (myJoystick.isPressed(joystick.JoystickButton.Center)) {
        led.setBrightness(255)
    } else {
        led.setBrightness(128)
    }
    
    basic.pause(100)
})
```

## License

MIT

## Supported targets

* for PXT/microbit
