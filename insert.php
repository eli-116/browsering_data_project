<?php
// adding a new game and uploading the corresponding image 
// this file gets the data from script.js and checks that all 6 fields are filled and saved the upload image.
// it adds a new row to the game table 
// it then sends a new game back, so the game can be displayed onto the page 

require 'db.php';
// this checks the fields 
$game = readGameFields();

//checks the uploaded image 
// it comes in as $_FILES and not $_POSt
if(!isset($_FILES['image']) || $_FILES['image']['error'] != UPLOAD_ERR_OK){
    sendError('Please Choose an image to upload.');
}

//getting files extension in lower case
$extension = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));

// only allowing a certain type of files only. 
$allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
if(!in_array($extension, $allowedExtensions)){
    sendError('File not allowed. Image must be .jpg, .jpeg, .png, .gif, or .webp');
}

// making sure the file being uploaded is a picture
if(getimagesize($_FILES['image']['tmp_name']) === false){
    sendError('Make sure the file is an Image.');
}

// saving the image into the image folder
$newFileName = 'game_' . time() . '_' . rand(1000, 9999) . '.' . $extension;
// short path as stored in MySQL
$imagePath = 'img/' . $newFileName;

if(!move_uploaded_file($_FILES['image']['tmp_name'], __DIR__ . '/' . $imagePath)){
    sendError('Could not save image.');
}

// adding a new row to the database
$stmt = $conn->prepare(
    'INSERT INTO games (name, developer, peakViews, prizePool, isMobile, genre, image) VALUES (?, ?, ?, ?, ?, ?, ?)'
);

$stmt->bind_param(
    'ssiiiss',
    $game['name'],
    $game['developer'],
    $game['peakViews'],
    $game['prizePool'],
    $game['isMobile'],
    $game['genre'],
    $imagePath
);

if(!$stmt->execute()){
    sendError('Could not save: ' . $stmt->error);
}

//sending everything back into the page
$game['id'] = $stmt->insert_id;
$game['image'] = $imagePath;
echo json_encode(['success' => true, 'game' => $game]);



