<?php 
// connecting the database and the small helper functions 
// this file is ran from the other files so the code wont have to be uploaded every time. 
// instead this file is called and ran

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'browser_data');

// all files answer with JSON. Browser Javascript reads it will JSON.parse()
header('Content-Type: application/json');

// helper fucntion that sends an error and stops 
function sendError($message){
    echo json_encode(['success' => false, 'error' => $message]);
    exit;
}

// opening the connection to MySQL
mysqli_report(MYSQLI_REPORT_OFF);
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

if($conn->connect_error){
    sendError('Could not connect to the database: ' . $conn->connect_error);
}

//utf8mb4 lets name with any characters 
$conn->set_charset('utf8mb4');

// read and check the game fields sent from the web page
function readGameFields(){
    $name = trim($_POST['name'] ?? '');
    $developer = trim($_POST['developer'] ?? '');
    $peakViews = trim($_POST['peakViews'] ?? '');
    $prizePool = trim($_POST['prizePool'] ?? '');
    $genre = trim($_POST['genre'] ?? '');

    // bool: 1 if its a mobile game
    if(($_POST['isMobile'] ?? '0') == '1'){
        $isMobile = 1;
    }else{
        $isMobile = 0;
    }

    // checking if the name field is empty (it cannot be)
    if($name === '' || $developer === '' ){
        sendError('Name and Developer cannot be empty.');
    }
    // making sure prizePool and PeakViews are numbers 0 or more 
    if(!is_numeric($peakViews) || !is_numeric($prizePool) || $peakViews < 0 || $prizePool < 0){
        sendError('Peak views and Prize Pool must be numbers and must be zero or more.');
    }

    $allowedGenres = ['MOBA', 'Battle Royale', 'Tactical Shooter'];
    if(!in_array($genre, $allowedGenres)){
        sendError('Please choose a genre from the list.');
    }

    return[
        'name' =>$name,
        'developer' =>$developer,
        'peakViews' => (int)$peakViews,
        'prizePool' => (int)$prizePool,
        'isMobile' => $isMobile,
        'genre' => $genre
    ];
}




