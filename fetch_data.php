<?php 
// this file sends all the data to the page 

//loading the connections ($conn and sendError() )from db.php
require 'db.php';

//asking for every game 
$result = $conn->query(
    'SELECT id, name, developer, peakViews, prizePool, isMobile, genre, image FROM games ORDER BY id');
if(!$result){
    sendError('Could not read the games: ' . $conn->error);
}

// putting each row into a php list  using fetch 
$games = [];
while($row = $result->fetch_assoc()){
    $row['id'] = (int)$row['id'];
    $row['peakViews'] = (int)$row['peakViews'];
    $row['prizePool'] = (int)$row['prizePool'];
    $row['isMobile'] = (int)$row['isMobile'];
    $games[] = $row;
}

//sending the list back to the browser as JSON
echo json_encode(['success' => true, 'games' => $games]);




