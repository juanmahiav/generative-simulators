// Use a configuration object for easy tuning
const config = {
    maxTrailLength: 500,
    damping: 0.9999,
    lineColor: '#4f46e5',
    trailFadeColor: 'rgba(40, 60, 120, 0.05)',
    lineWidth: 1.5,
};

// DOM elements
const canvas = document.getElementById('harmonographCanvas');
const ctx = canvas.getContext('2d');
const sliders = {
    freqX: document.getElementById('freqX'),
    freqY: document.getElementById('freqY'),
    phase: document.getElementById('phase'),
    timeStep: document.getElementById('timeStep')
};
const valueDisplays = {
    freqX: document.getElementById('freqXValue'),
    freqY: document.getElementById('freqYValue'),
    phase: document.getElementById('phaseValue'),
    timeStep: document.getElementById('timeStepValue')
};
const resetButton = document.getElementById('resetButton');

// Encapsulate State
const state = {
    width: 0,
    height: 0,
    centerX: 0,
    centerY: 0,
    trail: [],
    time: 0,
    amplitudeX: 0,
    amplitudeY: 0,
    sliderValues: {
        timeStep: 0,
        freqX: 0,
        freqY: 0,
        phase: 0,
    }
};

/**
 * Initializes and resets the simulation.
 */
const setup = () => {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    canvas.width = state.width;
    canvas.height = state.height;
    state.centerX = state.width / 2;
    state.centerY = state.height / 2;

    state.trail = [];
    state.time = 0;

    // Set initial amplitude based on canvas size
    state.amplitudeX = Math.min(state.width, state.height) / 3;
    state.amplitudeY = Math.min(state.width, state.height) / 3;

    // Clear the canvas
    ctx.fillStyle = getComputedStyle(document.body).backgroundColor;
    ctx.fillRect(0, 0, state.width, state.height);

    // Update UI with initial values and get slider values
    updateUI();
};

/**
 * Reads slider values, updates the UI display, and stores the values in the state.
 */
const updateUI = () => {
    // Read and store values once on input
    state.sliderValues.freqX = parseFloat(sliders.freqX.value);
    state.sliderValues.freqY = parseFloat(sliders.freqY.value);
    state.sliderValues.phase = parseFloat(sliders.phase.value);
    state.sliderValues.timeStep = parseInt(sliders.timeStep.value, 10);

    // Update UI displays
    valueDisplays.freqX.textContent = state.sliderValues.freqX;
    valueDisplays.freqY.textContent = state.sliderValues.freqY;
    valueDisplays.phase.textContent = state.sliderValues.phase.toFixed(2);
    valueDisplays.timeStep.textContent = state.sliderValues.timeStep;
};

/**
 * The main animation loop.
 */
const animate = () => {
    update();
    render();
    requestAnimationFrame(animate);
};

/**
 * Updates the physics and state of the harmonograph.
 */
const update = () => {
    state.time += state.sliderValues.timeStep;
    state.amplitudeX *= config.damping;
    state.amplitudeY *= config.damping;
};

/**
 * Renders the current state of the harmonograph.
 */
const render = () => {
    // Fading trail effect
    ctx.fillStyle = config.trailFadeColor;
    ctx.fillRect(0, 0, state.width, state.height);

    // Calculate new point
    const x = state.centerX + state.amplitudeX * Math.sin(state.time * state.sliderValues.freqX / 100);
    const y = state.centerY + state.amplitudeY * Math.cos(state.time * state.sliderValues.freqY / 100 + state.sliderValues.phase * Math.PI);

    // Add point to trail and manage length
    state.trail.push({ x, y });
    if (state.trail.length > config.maxTrailLength) {
        state.trail.shift();
    }

    // Draw the trail
    if (state.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(state.trail[state.trail.length - 2].x, state.trail[state.trail.length - 2].y);
        ctx.lineTo(state.trail[state.trail.length - 1].x, state.trail[state.trail.length - 1].y);
        ctx.strokeStyle = config.lineColor;
        ctx.lineWidth = config.lineWidth;
        ctx.stroke();
    }
};

/**
 * Handles slider input by resetting the simulation and updating the UI.
 */
const handleSliderInput = () => {
    // Reset the drawing state to start a new pattern
    state.trail = [];
    state.time = 0;
    updateUI();
};

// Add a single listener for all slider inputs using for...of
for (const slider of Object.values(sliders)) {
    slider.addEventListener('input', handleSliderInput);
}

// Event listeners
window.addEventListener('resize', setup);
resetButton.addEventListener('click', setup);

// Initial setup and start the loop
setup();
animate();