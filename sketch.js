let snowflakes = [];


function setup() {
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);

  for (let i = 0; i < 300; i++) {
    snowflakes.push(new Snowflake());
  }

  describe('A black canvas with white snowflakes falling from the top to the bottom of the canvas.');
}



function draw() {
  background(0);

  let frame = frameCount / 60;

  for (let snowflake of snowflakes) {
    snowflake.update(frame);
    snowflake.display();
  }
}

class Snowflake {
  constructor() {
    this.posX = 0;
    this.posY = random(-height, 0);
    this.initialangle = random(0, 360);
    this.size = random(2, 5);
    this.radius = sqrt(random(pow(width / 2, 2)));
    this.color = color(random(200, 255), random(200, 255), random(200, 255));
  }

  update(time) {
    let angularSpeed = 35;
    let angle = this.initialangle + angularSpeed * time;
    
    this.posX = width / 2 + this.radius * sin(angle);
    let ySpeed = 8 / this.size;
    this.posY += ySpeed;

    if (this.posY > height) {
        this.posY = - 50;
    }
  }

  display() {
    fill(this.color);
    noStroke();
    ellipse(this.posX, this.posY, this.size);
  }
}

