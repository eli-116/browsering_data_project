<?php
// this saves and updates the edits made to current existing games

require 'db.php';

// get the game id that is getting the update
$id = (int) ($_POST['id'] ?? 0);
if($id <= 0){
    sendError('Missing or wrong game id.');
}

// reading and checking the new vlaues are valid
$game = readGameFields();

// updating the row in MySQL
$stmt = $conn->prepare(
    'UPDATE games
    SET name = ?, developer = ?, peakViews = ?, prizePool =?, isMobile = ?, genre = ?
    WHERE id = ?'
);

$stmt->bind_param(
    'ssiiisi',
    $game['name'],
    $game['developer'],
    $game['peakViews'],
    $game['prizePool'],
    $game['isMobile'],
    $game['genre'],
    $id
);

if(!$stmt->execute()){
    sendError('Game cannot update: ' . $stmt->error);
}

echo json_encode(['success' => true]);
