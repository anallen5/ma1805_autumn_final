let nums = []; //images defined
let i = 1; //variable for the array above

function preload() { 
    //loaded in reverse order of showing
    //each album art displayed with the original/reference image after it
    nums[6] = loadImage("threeref.jpg");
    nums[5] = loadImage("album3.jpg");

    nums[4] = loadImage("tworef.jpg");
    nums[3] = loadImage("album2.jpg");

    nums[2] = loadImage("oneref.jpg");
    nums[1] = loadImage("album1.jpg");

//audio (only one works without overlap)
    noises = loadSound("take-me-to-war.mp3");
}

function setup() {
    createCanvas(windowWidth, windowHeight); 
    background(0); //black background
    image(nums[i], windowWidth/4, windowHeight/20); 
    //fits image in the center of the screen for the most part

    noises.play();
    noises.amp(0.4);
    //audio is played as soon as page loads
}
console.log ('main . js loaded')

    
function mouseClicked() {
    i++;  //self increase per click

    background(0); //resets background and removes previous image
    image(nums[i], windowWidth/4, windowHeight/20); //next image is loaded based on the value of i in the counter. 
console.log ('imagechange worked')
}

