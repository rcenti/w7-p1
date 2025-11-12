let modeButton;

function setup(){
    createCanvas(400,400);
    modeButton = createButton("-(o-o)-");
    
    const mainContainer = select("main");
    modeButton.parent(mainContainer);
    modeButton.position(0,370);
    modeButton.size(400);
    modeButton.mouseClicked(newShape);

    background(200, 10, 500);
}

function newShape() {
    fill(random(255), random(255), random(255));
    circle(random(width), random(width), random(0,100));
}
