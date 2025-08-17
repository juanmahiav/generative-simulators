# Harmonograph Simulator

This digital model replicates a physical mechanical device that employs pendulums to generate complex, stunning geometric patterns. It is implemented as a single HTML and JavaScript file, using the HTML5 <canvas> element to showcase captivating, ever-changing designs. Users can manipulate sliders to alter the frequencies and phases of the "pendulums," observing the pattern change immediately.

## How to Run the Code

* Save the file: Save the HTML and JavaScript code in a file named index.html.

* Open in a browser: Open index.html in your preferred web browser (such as Chrome, Firefox, or Edge).

* Start creating! The app will start drawing immediately. Move the sliders to see the pattern change, and click "Reset" to begin a new drawing from scratch.

## Code Breakdown

Let's examine the key sections of the JavaScript code to see how it animates the harmonograph.

### Configuration and DOM Elements

At the top of the file, a config object consolidates all adjustable settings. We also select all required HTML elements, like the canvas and sliders, and assign them to const variables.

### Encapsulating State

You will see a state object with properties like width, height, and trail, which simplifies tracking.

### The setup() Function

Think of this as the program's "reset" button. The setup() function runs when the page first loads, when the Reset button is clicked, or when the window is resized. It performs tasks such as:

* Setting the canvas size to match the window.
* Calculating the canvas's center point.
* Clearing the drawing and resetting the trail that stores all points.
* Calling **updateUI()** to update the slider displays.

This setup function initializes all critical variables in our state object and acts as the starting point for every new drawing.

### The Animation Loop

This is the heart of the app! The `animate()` function tells the browser to continuously redraw the canvas. It runs in a loop and calls two essential functions:

* **update()**: This function updates the simulation's physics by increasing the time and gradually reducing the amplitude (size) of the drawing, resulting in a captivating spiraling effect.

* **render()**: This drawing function calculates the next point on the harmonograph's path using trigonometry (Math.sin and Math.cos). It draws a tiny line connecting the last two points, ultimately creating the complete pattern.

This is what the core calculation looks like:

```javascript
const x = state.centerX + state.amplitudeX * Math.sin(state.time * state.sliderValues.freqX / 100);
const y = state.centerY + state.amplitudeY * Math.cos(state.time * state.sliderValues.freqY / 100 + state.sliderValues.phase * Math.PI);
```

These two lines are the mathematical magic of the harmonograph. The Math.sin and Math.cos functions create a smooth, oscillating motion that, when combined, create the complex patterns.

### Event Handling

We use event listeners to react to user actions. For example, when you move a slider, the **handleSliderInput()** function is triggered. This function resets the drawing and makes sure the on-screen text shows the new slider value.

## License

This project is licensed under the MIT License.