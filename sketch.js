
let player;
let jumpCount = 1;
let bg;
//Creates Canvas, all the current walls and sets the gravity.

function preload() {
  player = new Sprite(100,400,30,60);
  player.rotationLock = true;
  player.friction = 10;
  player.bounciness = 0;
  player.image = 'Cursor.png';
  bg = loadImage('Background.jpg');
  font = loadFont("dogica.ttf");
  podcast = loadSound("Ferreira_Fernando_Podcast.wav");
}
function setup() {
  let cnv = createCanvas(750,750);
  cnv.parent('sketch-container');
  stroke(0);
  strokeWeight(3);
  textAlign(CENTER);
  textSize(10);
  textFont(font);
  world.gravity.y = 8;
  platforms = new Group();
  platforms.image = 'Platform.png';
  platform1 = new platforms.Sprite(132, 500, 128,64, STATIC);
  platform2 = new platforms.Sprite(400, 700, 128,64, STATIC);
  platform3 = new platforms.Sprite(700, 700, 128,64, STATIC);
  platform4 = new platforms.Sprite(820, 700, 128,64, STATIC);
  platform5 = new platforms.Sprite(900, 630, 128,64, STATIC);
  platform6 = new platforms.Sprite(820, 550, 128,64, STATIC);
  platform7 = new platforms.Sprite(400, 450, 128,64, STATIC);
  platform8 = new platforms.Sprite(700, 450, 128,64, STATIC);
  platform9 = new platforms.Sprite(820, 450, 128,64, STATIC);
  platform10 = new platforms.Sprite(900, 380, 128,64, STATIC);
  platform11 = new platforms.Sprite(820, 300, 128,64, STATIC);
}

function draw() {
  let videoElement = document.getElementById("video-container");
  let video = document.querySelector('video');
  image(bg,0,0);
  stroke(0);
  strokeWeight(3);
  fill(255);
  text("Use A and D to move, and SPACE to jump.", width/2, 20);
 textSize(12);
  text("Podcast right this way " + "\n" + "                 --->", 620, 600);
  text("Pirates right this way " + "\n" + "                 --->", 620, 350);
  if(kb.pressing('a'))
    {
      player.x -= 3;
      if(kb.presses('space') && jumpCount == 1)
    {
      player.bearing = -180;
      player.vel.y = 22;
      jumpCount --;
    }
      
    }
  else if(kb.pressing('d'))
    {
      player.x += 3;
      if(kb.presses('space') && jumpCount == 1)
    {
      player.vel.y = 22;
      jumpCount --;
    }
      
    }
  //Applies an upward force when the player jumps and decreases jump count.
   if(kb.presses('space') && jumpCount == 1)
    {
      player.vel.y = 22;
      jumpCount --;
    }
  if(player.y > 800)
    {
      reset();
    }
  //Checks collision with floors to reset jump count.
  if(player.vel.y == 0)
    {
      jumpCount = 1;
    }   
    if(player.x > 750 && player.y > 500 && !podcast.isPlaying())
    {
      podcast.play();
    }
    if(!(player.x > 750 && player.y > 500) && podcast.isPlaying())
    {
      podcast.stop();
    }
    if(player.x > 750 && (player.y > 200) && (player.y < 500))
    {
      videoElement.style.display = "flex";
      video.play();
    }
    else
    {
      videoElement.style.display = "none";
      video.pause();
    }
    
}
function reset()
{
  player.x = 100;
  player.y = 400;
}