let colorPicker1;
let colorPicker2;

function setup(){
    createCanvas(400, 400);
    colorPicker1 = createColorPicker();
    colorPicker2 = createColorPicker();

    const container = select("main");             
    colorPicker1.parent(container);
    colorPicker2.parent(container);

    colorPicker1.position(0, 373);
    colorPicker2.position(350, 0);

}

function draw() {
    background(colorPicker1.value());
    fill(colorPicker2.value());

    textAlign(CENTER);
    textSize(50)
    text("∩( ´∀` )∩", width/2, height/2);
}