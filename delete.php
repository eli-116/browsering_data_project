<?php
// remove a game from the database 
// when deleting the game id gets sent here and the row gets deleted form the database and from the page
require 'db.php';

// grabbing the id of the game that's getting deleted
$id = (int)($_POST['id'] ?? 0);

if($id <= 0){
    sendError('Missing or wrong game id.');
}

//deleting the row 
$stmt = $conn->prepare('DELETE FROM games WHERE id = ?');
$stmt->bind_param('i', $id);

if(!$stmt->execute()){
    sendError('Could not delete the game: ' . $stmt->error);
}

// making sure it was deleted
if($stmt->affected_rows === 0){
    sendError('No game with that id was found.');
}

echo json_encode(['success' => true]);



