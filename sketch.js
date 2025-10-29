let xOrg = 20;
let yOrg = 20;
let xDist = 460;
let yDist = 460;


function setup() {
  // Create a canvas that fills the entire browser window

  createCanvas(500, 500);
  background(255);

  for(let j = 0; j< 12; j++)
    {
      for(let i = 0; i < 4; i++)
        {
          switch(i)
          {
            case 0:
              if (j!=0)
                //xDist = xDist - 20;
              stroke(random(0, 230));
              strokeWeight(5, 4);
              line(xOrg, yOrg, xOrg+xDist, yOrg);
              xOrg = xOrg+xDist;
              genPoint(xOrg,yOrg);
              break;
            case 1:
              if (j!=0)
                yDist = yDist - 19;

              stroke(random(0, 230));
              strokeWeight(5, 4);
              line(xOrg, yOrg, xOrg, yOrg+yDist);
              yOrg = yOrg+yDist;
              genPoint(xOrg,yOrg);
              break;
            case 2:
              if (j!=0)
                xDist = xDist - 19;

              stroke(random(0, 230));
              strokeWeight(5, 4);
              line(xOrg, yOrg, xOrg-xDist, yOrg);
              xOrg = xOrg-xDist;
              xDist = xDist - 21;
              genPoint(xOrg,yOrg);
              break;
            case 3:
              yDist = yDist - 21;

              stroke(random(0, 230));
              strokeWeight(5, 4);
              line(xOrg, yOrg, xOrg, yOrg-yDist);
              yOrg = yOrg-yDist;
              genPoint(xOrg,yOrg);
              break;
            default:
              break;
          }
          print('xDist:' + xDist);
          print('yDist:' + yDist);
          
      
        }
  
    }
  
}

function draw() {
  background(random(0, 255), 0);


}


function genPoint(x, y)
{
    push();
    strokeWeight(random(4, 19));
    stroke(random(0, 255));
    point(x,y);
    pop();
}