lEyeX = 0;
rEyeX = 0;
lEyeY = 0;
rEyeY = 0;
rShoulderX = 0;
rShoulderY = 0;
lShoulderX = 0;
lShoulderY = 0;

function preload(){
    lasers = loadImage("https://i.postimg.cc/c1v1ttBJ/red-Lens-Flare.webp")
    rShoulderPad = loadImage("https://i.postimg.cc/43Hwh5yb/image-removebg-preview-(11).png")
    lShoulderPad = loadImage("https://i.postimg.cc/g2W6KHgq/image-removebg-preview-(12).png")
}

function setup(){
    const canvas = createCanvas(500,500);
    canvas.center();
    video = createCapture(VIDEO);
    video.size(500,500);
    video.hide();

    poseNet = ml5.poseNet(video, modelLoaded());
    poseNet.on("pose", gotPoses);
}


function modelLoaded(){
console.log("PoseNet Initialized");
}

function gotPoses(results){

    if(results.length > 0){
        console.log(results);

        lEyeX = results[0].pose.leftEye.x;
        rEyeX = results[0].pose.rightEye.x;
        lEyeY = results[0].pose.leftEye.y;
        rEyeY = results[0].pose.rightEye.y;

        lShoulderX = results[0].pose.leftShoulder.x;
        rShoulderX = results[0].pose.rightShoulder.x;
        lShoulderY = results[0].pose.leftShoulder.y;
        rShoulderY = results[0].pose.rightShoulder.y;
    
        console.log("rEyeX = " + rEyeX + ", rEyeY = " + rEyeY);
        console.log("lEyeX = " + lEyeX + ", lEyeY = " + lEyeY);
    }

}

function draw(){
    image(video, 0, 0, 500, 500);
    image(lasers, rEyeX - 50, rEyeY - 50, 100, 100);
    image(lasers, lEyeX - 50, lEyeY - 50, 100, 100);
    image(lShoulderPad, rShoulderX - 200, rShoulderY - 60, 200, 200);
    image(rShoulderPad, lShoulderX- 20, lShoulderY - 20, 200, 200);

}

function takeSnapshot(){
    save("photo.png");
}
