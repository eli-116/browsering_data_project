-- This file creates the database table
-- This runs one time and builds the games table with 10 games
-- if it is ran more than once, all the new edits that were made would be removed. It will reload the original 10 games onto the table

-- Creating the database 
CREATE DATABASE IF NOT EXISTS browser_data;
USE browser_data;

-- if the table exists, remove it 
DROP TABLE IF EXISTS games;

-- creating the table 
-- each game has a unique id number, a name, number of views at its peak, the prizepool, a bool value if its mobile or not, and an image
CREATE TABLE games(
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    developer   VARCHAR(100) NOT NULL,
    peakViews   INT NOT NULL,
    prizePool   INT NOT NULL,
    isMobile    TINYINT(1) NOT NULL,
    genre       VARCHAR(50) NOT NULL,
    image       VARCHAR(255) NOT NULL
);

-- inserting the starting games into the table 
INSERT INTO games (name, developer, peakViews, prizePool, isMobile, genre, image) VALUES
('Mobile Legends: Bang Bang', 'Moonton', 5680304, 6160370, 1, 'MOBA', 'img/mobile_legend.jpg'),
('Counter-Strike', 'Valve', 2753128, 23497723, 0, 'Tactical Shooter', 'img/counter_strike.png'),
('League of Legends', 'Riot Games', 2315920, 7680202, 0, 'MOBA', 'img/league_legends.jpg'),
('Dota 2', 'Valve', 1796267, 14587500, 0, 'MOBA', 'img/dota.jpg'),
('PUBG Mobile', 'Tencent', 1791774, 8437572, 1, 'Battle Royale', 'img/pubg_mobile.jpg'),
('Valorant', 'Riot Games', 1491483, 8601586, 0, 'Tactical Shooter', 'img/valorant.jpg'),
('Fortnite', 'Epic Games', 1011169, 7772344, 0, 'Battle Royale', 'img/fortnite.jpg'),
('PUBG: Battlegrounds', 'Krafton', 808543, 5915196, 0, 'Battle Royale', 'img/pubg_battlegrounds.jpg'),
('Free Fire', 'Garena', 804934, 3758573, 1, 'Battle Royale', 'img/free_fire.jpg'),
('Honor of Kings', 'TiMi Studio', 777965, 7894575, 1, 'MOBA', 'img/honer_of_king.jpg');

