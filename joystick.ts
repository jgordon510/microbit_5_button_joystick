/**
 * Custom blocks for 5-button digital joystick
 */
//% weight=100 color=#0fbc11 icon="\uf11b" block="Joystick"
namespace joystick {
    
    export enum JoystickButton {
        //% block="up"
        Up,
        //% block="down"
        Down,
        //% block="left"
        Left,
        //% block="right"
        Right,
        //% block="center"
        Center
    }

    export class Joystick {
        private upPin: DigitalPin;
        private downPin: DigitalPin;
        private leftPin: DigitalPin;
        private rightPin: DigitalPin;
        private centerPin: DigitalPin;

        constructor(
            up: DigitalPin,
            down: DigitalPin,
            left: DigitalPin,
            right: DigitalPin,
            center: DigitalPin
        ) {
            this.upPin = up;
            this.downPin = down;
            this.leftPin = left;
            this.rightPin = right;
            this.centerPin = center;

            // Set all pins as input with pull-up resistors
            // Assuming buttons connect to ground when pressed
            pins.setPull(up, PinPullMode.PullUp);
            pins.setPull(down, PinPullMode.PullUp);
            pins.setPull(left, PinPullMode.PullUp);
            pins.setPull(right, PinPullMode.PullUp);
            pins.setPull(center, PinPullMode.PullUp);
        }

        /**
         * Check if a specific button is pressed
         * @param button the button to check
         */
        //% block="$this button $button is pressed"
        //% blockId=joystick_is_pressed
        //% this.defl=myJoystick
        //% weight=90
        isPressed(button: JoystickButton): boolean {
            let pin: DigitalPin;
            
            switch (button) {
                case JoystickButton.Up:
                    pin = this.upPin;
                    break;
                case JoystickButton.Down:
                    pin = this.downPin;
                    break;
                case JoystickButton.Left:
                    pin = this.leftPin;
                    break;
                case JoystickButton.Right:
                    pin = this.rightPin;
                    break;
                case JoystickButton.Center:
                    pin = this.centerPin;
                    break;
                default:
                    return false;
            }
            
            // Return true if pin is low (button pressed to ground)
            return pins.digitalReadPin(pin) == 0;
        }

        /**
         * Get the current X axis value (-1 for left, 0 for center, 1 for right)
         */
        //% block="$this X axis"
        //% blockId=joystick_x_axis
        //% this.defl=myJoystick
        //% weight=80
        getX(): number {
            if (this.isPressed(JoystickButton.Left)) {
                return -1;
            } else if (this.isPressed(JoystickButton.Right)) {
                return 1;
            }
            return 0;
        }

        /**
         * Get the current Y axis value (-1 for down, 0 for center, 1 for up)
         */
        //% block="$this Y axis"
        //% blockId=joystick_y_axis
        //% this.defl=myJoystick
        //% weight=70
        getY(): number {
            if (this.isPressed(JoystickButton.Down)) {
                return -1;
            } else if (this.isPressed(JoystickButton.Up)) {
                return 1;
            }
            return 0;
        }

        /**
         * Run code when a button is pressed
         * @param button the button to monitor
         * @param handler the code to run when pressed
         */
        //% block="on $this button $button pressed"
        //% blockId=joystick_on_button_pressed
        //% this.defl=myJoystick
        //% weight=60
        onButtonPressed(button: JoystickButton, handler: () => void) {
            let pin: DigitalPin;
            
            switch (button) {
                case JoystickButton.Up:
                    pin = this.upPin;
                    break;
                case JoystickButton.Down:
                    pin = this.downPin;
                    break;
                case JoystickButton.Left:
                    pin = this.leftPin;
                    break;
                case JoystickButton.Right:
                    pin = this.rightPin;
                    break;
                case JoystickButton.Center:
                    pin = this.centerPin;
                    break;
                default:
                    return;
            }
            
            pins.onPulsed(pin, PulseValue.Low, handler);
        }

        /**
         * Run code when a button is released
         * @param button the button to monitor
         * @param handler the code to run when released
         */
        //% block="on $this button $button released"
        //% blockId=joystick_on_button_released
        //% this.defl=myJoystick
        //% weight=50
        onButtonReleased(button: JoystickButton, handler: () => void) {
            let pin: DigitalPin;
            
            switch (button) {
                case JoystickButton.Up:
                    pin = this.upPin;
                    break;
                case JoystickButton.Down:
                    pin = this.downPin;
                    break;
                case JoystickButton.Left:
                    pin = this.leftPin;
                    break;
                case JoystickButton.Right:
                    pin = this.rightPin;
                    break;
                case JoystickButton.Center:
                    pin = this.centerPin;
                    break;
                default:
                    return;
            }
            
            pins.onPulsed(pin, PulseValue.High, handler);
        }
    }

    /**
     * Create a new Joystick object
     * @param upPin the pin connected to the up button
     * @param downPin the pin connected to the down button
     * @param leftPin the pin connected to the left button
     * @param rightPin the pin connected to the right button
     * @param centerPin the pin connected to the center button
     */
    //% block="create joystick|up on $upPin|down on $downPin|left on $leftPin|right on $rightPin|center on $centerPin"
    //% blockId=joystick_create
    //% upPin.defl=DigitalPin.P0
    //% downPin.defl=DigitalPin.P1
    //% leftPin.defl=DigitalPin.P2
    //% rightPin.defl=DigitalPin.P8
    //% centerPin.defl=DigitalPin.P12
    //% blockSetVariable=myJoystick
    //% weight=100
    export function create(
        upPin: DigitalPin,
        downPin: DigitalPin,
        leftPin: DigitalPin,
        rightPin: DigitalPin,
        centerPin: DigitalPin
    ): Joystick {
        return new Joystick(upPin, downPin, leftPin, rightPin, centerPin);
    }
}
