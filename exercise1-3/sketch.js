let colorPicker;
let modeButton;
let slider;


function setup() {
    createCanvas(800, 800);
    background(255);

    const mainContainer = select("main");
    modeButton = createButton("clear");
    modeButton.parent(mainContainer);
    modeButton.position(0,800);
    modeButton.size(100);
    modeButton.mousePressed(() => background(255));

    slider = createSlider(5, 255);
    slider.parent(mainContainer);
    slider.position(110, 800);
    slider.size(80)

    colorPicker = createColorPicker(); 
    colorPicker.parent(mainContainer);
    colorPicker.position(200, 800);
}

function draw() {
    if (mouseIsPressed){
        fill(colorPicker.value());
        circle(mouseX, mouseY, slider.value());
    }
}