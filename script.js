// Global variables 
// items are the lists of games;
// currGame is the index of the curretn game 
var items = [];
var currGame = 0;

// sending request to php using GET and POSt 
// method is GET for asking for data and POST and POSt to send data 
// url is the url of the file to call
// data is the information to send
// whendone is a function to run when the server answers
function sendRequest(method, url, data, whenDone){
    var xhttp = new XMLHttpRequest();

    // run this everytime request changes states
    // when readyState = 4 => finished 
    // status 200 => ok
    xhttp.onreadystatechange = function(){
        if(this.readyState === 4){
            if(this.status === 200){
                // turning json text into an object
                var response = JSON.parse(this.responseText);
                whenDone(response);
            }else{
                alert('The server had a problem. Status: ' + this.status + '. ');
            }
        }
    };
    // true means to not freeze the page while waiting 
    xhttp.open(method, url, true);
    xhttp.send(data);
}

// loading the games from the database
// runs once when the page open, the data comes from MySQL and all edits are still there
function loadItems(){
    sendRequest('GET', 'fetch_data.php', null, function (response){
        if(response.success){
            //saving the list, start at the first game, and show it on the screen
            items = response.games;
            currGame = 0;
            showItem();
        }else{
            alert(response.error);
        }
    });
}

//showing current game to the user
function showItem(){
    setEditMode(false);
    // if all games are deleted. list is empty 
    if(items.length === 0){
        document.getElementById('name').value = '';
        document.getElementById('developer').value = '';
        document.getElementById('peakViews').value = '';
        document.getElementById('prizePool').value = '';
        document.getElementById('isMobile').checked = false;
        document.getElementById('gameImg').removeAttribute('src');
        document.getElementById('position').textContent = '(0/0)';
        return;
    }

    // fill in the blanks in the boxes
    var game = items[currGame];
    document.getElementById('name').value = game.name;
    document.getElementById('developer').value = game.developer;
    document.getElementById('peakViews').value = game.peakViews;
    document.getElementById('prizePool').value = game.prizePool;

    document.getElementById('isMobile').checked = (game.isMobile === 1);
    document.getElementById('genre').value = game.genre;
    document.getElementById('gameImg').src = game.image;
    document.getElementById('gameImg').alt = game.name;

    // showing the position of the games. we add one since the general public start from 1 rather than 0 
    document.getElementById('position').textContent = '(' + (currGame + 1) + '/' + items.length + ')';

    //highest allowed number equal to the list size
    document.getElementById('searchBox').max = items.length;
}

// this is how the navigations are done. 
// each function changes the current game and then reruns showitem()
function goFirst(){
    currGame = 0;
    showItem();
}
function goPrev(){
    if(currGame > 0){
        currGame--; 
        showItem();
    }
}
function goNext(){
    //only go forward if not on the last game
    if(currGame < items.length - 1){
        currGame++;
        showItem();
    }
}
function goLast(){
    if(items.length > 0){
        currGame = items.length - 1;
        showItem();
    }
}
function searchByNumber(){
    var number = parseInt(document.getElementById('searchBox').value);
    if(number >= 1 && number <= items.length){
        currGame = number - 1;
        showItem();
    }else{
        alert('Enter a number between 1 and ' + items.length + '.');
    }
}

// making edits 
function setEditMode(on){
    document.getElementById('name').readOnly = !on;
    document.getElementById('developer').readOnly = !on;
    document.getElementById('peakViews').readOnly = !on;
    document.getElementById('prizePool').readOnly = !on;
    document.getElementById('isMobile').disabled = !on;
    document.getElementById('genre').disabled = !on;

    if(on){
        document.getElementById('editToggle').textContent = 'Edit: ON';
        document.getElementById('saveBtn').style.display = 'inline-block';
        document.getElementById('itemForm').classList.add('editing');
    }else{
        document.getElementById('editToggle').textContent = 'Edit: OFF';
        document.getElementById('saveBtn').style.display = 'none';
        document.getElementById('itemForm').classList.remove('editing');
    }
}

// runs when edit is selected 
function toggleEdit(){
    //if list emoty, nothing to edit 
    if(items.length === 0){
        return;
    }
    // if save button is showing, edit is on 
    var editIsOn = document.getElementById('saveBtn').style.display === 'inline-block';

    if(editIsOn){
        // if edits are turned off, the original values are placed back.
        showItem();
    }else{
        setEditMode(true);
    }
}

// sending new values to update.php. this happens when save changes is clicked 
function saveChanges(){
    var game = items[currGame];
    var formData = new FormData();
    // this get the game that needs the changes 
    formData.append('id', game.id);
    formData.append('name', document.getElementById('name').value.trim());
    formData.append('developer', document.getElementById('developer').value.trim());
    formData.append('peakViews', document.getElementById('peakViews').value);
    formData.append('prizePool', document.getElementById('prizePool').value);
    formData.append('genre', document.getElementById('genre').value);
    if(document.getElementById('isMobile').checked){
        formData.append('isMobile', 1);
    }else{
        formData.append('isMobile', 0);
    }


    sendRequest('POST', 'update.php', formData, function(response){
        if(response.success){
            // updating the copy in the list 
            game.name = document.getElementById('name').value.trim();
            game.developer = document.getElementById('developer').value.trim();
            game.genre = document.getElementById('genre').value;
            game.peakViews = Number(document.getElementById('peakViews').value);
            game.prizePool = Number(document.getElementById('prizePool').value);
            if(document.getElementById('isMobile').checked){
                game.isMobile = 1;
            }else{
                game.isMobile = 0;
            }
            showItem();
            alert('Changes Saved.');
        }else{
            alert(response.error);
        }
    });
}

// deleting a game from the database and from the page 
function deleteItem(){
    if(items.length === 0 ){
        return;
    }
    var game = items[currGame];
    // ok gives true. if cancelled then stop 
    if(!confirm('Delete "' + game.name + '"?')){
        return;
    }
    var formData = new FormData();
    formData.append('id', game.id);
    
    sendRequest('POST', 'delete.php', formData, function (response){
        if(response.success){
            // removing 1 item at that position from the list
            items.splice(currGame, 1);

            // if last game on the list is deleted, currGame is not pointing to an unexisting game position. so remove 1 from a length
            if(currGame > items.length - 1){
                currGame = items.length - 1;
            }
            if(currGame < 0){
                currGame = 0;
            }
            showItem();
        }else{
            alert(response.error);
        }
    });
}
// opeing the popup to add a new game
// only runs when the button is clicked
function openAddForm(){
    document.getElementById('addGame').showModal();
}
//closing the popup 
function closeAddForm(){
    document.getElementById('insertForm').reset();
    document.getElementById('addGame').close();
}

// inserting a new game 
// runs when "add Game" form is submitted
function insertItem(event){
    // preventDefualt() prevents from the whole page reloading, instead we send the data ourself
    event.preventDefault();

    var formData = new FormData();
    formData.append('name', document.getElementById('new_name').value.trim());
    formData.append('developer', document.getElementById('new_developer').value.trim());
    formData.append('peakViews', document.getElementById('new_peakViews').value);
    formData.append('prizePool', document.getElementById('new_prizePool').value);
    formData.append('genre', document.getElementById('new_genre').value);
    if(document.getElementById('new_isMobile').checked){
        formData.append('isMobile', 1);
    }else{
        formData.append('isMobile', 0);
    }
    
    // The picture file. ".files" is the list of chosen files 
    // this shows up in $_FILES['image'] and not $_POST
    formData.append('image', document.getElementById('new_image').files[0]);
    sendRequest('POST', 'insert.php', formData, function(response){
        if(response.success){
            // php sends back the new game with the new id and new image 
            // add it to the end of the list, we go that to position and show it on the page 
            items.push(response.game);
            currGame = items.length - 1;
            showItem();
            closeAddForm();
            alert('Game Has Been Added.');
        }else{
            alert(response.error);
        }
    });
}

// organizing 
// order by name 
function sortByName(){
    items.sort(function (a, b){
        return a.name.localeCompare(b.name);
    });
    currGame = 0;
    showItem();
}

// default order, ordering by id number
function sortByDefault(){
    items.sort(function (a, b){
        return a.id - b.id;
    });
    currGame = 0;
    showItem();
}

// connecting buttons to their corresponding buttons 
document.getElementById('goFirst').addEventListener('click', goFirst);
document.getElementById('prev').addEventListener('click', goPrev);
document.getElementById('next').addEventListener('click', goNext);
document.getElementById('goLast').addEventListener('click', goLast);
document.getElementById('search').addEventListener('click', searchByNumber);

document.getElementById('editToggle').addEventListener('click', toggleEdit);
document.getElementById('saveBtn').addEventListener('click', saveChanges);
document.getElementById('deleteBtn').addEventListener('click', deleteItem);

document.getElementById('sortName').addEventListener('click', sortByName);
document.getElementById('sortDefault').addEventListener('click',sortByDefault);

// we are inserting on submit. the required boxes are required to be filled
document.getElementById('insertForm').addEventListener('submit', insertItem);

document.getElementById('openAddBtn').addEventListener('click', openAddForm);
document.getElementById('cancelAdd').addEventListener('click', closeAddForm);

// the start, everything gets setup and games are loaded from the database
loadItems();