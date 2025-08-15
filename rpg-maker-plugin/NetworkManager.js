// NetworkManager.js

/*:
 * @plugindesc Provides network functionality for RPG Maker MV
 * @author ChefeTETETE
 *
 * @help This plugin provides network communication capabilities
 * using an external Go server.
 */

(function() {
    // Import your existing SMN functionality
    var SMN = $smn;
    
    // NetworkManager namespace
    var NetworkManager = {};
    window.NetworkManager = NetworkManager;
    
    // Configuration
    NetworkManager.serverUrl = "http://localhost:3000"; // Change this to your Go server address
    
    // Initialize connection
    NetworkManager.initialize = function() {
        console.log("NetworkManager initialized");
        // You can add any initialization code here
    };
    
    // Send data to server
    NetworkManager.sendRequest = function(endpoint, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", this.serverUrl + endpoint, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                callback(xhr.responseText);
            }
        };
        xhr.send(JSON.stringify(data));
    };

    NetworkManager.sendPlayerPosition = function(x, y, mapId, direction) {
        this.sendRequest("/position/move", {
            playerId: $gamePlayer._characterIndex,
            x: x,
            y: y,
            mapId: mapId,
            direction: this.getPlayerDirection() // Implement this if needed
        }, function(response) {
            if (response.success) {
                console.log("Position synced:", x, y);
            } else {
                console.error("Position sync failed");
            }
        });
    };

    // Optional: Get facing direction
    NetworkManager.getPlayerDirection = function() {
        return $gamePlayer.direction();
    };
    
    // Example: Player movement
    // NetworkManager.sendPlayerPosition = function(x, y, mapId) {
    //     this.sendRequest("/player/move", {
    //         x: x,
    //         y: y,
    //         mapId: mapId,
    //         playerId: $gamePlayer._characterId
    //     }, function(response) {
    //         console.log("Position updated:", response);
    //     });
    // };
    
    // Example: GM command
    NetworkManager.sendGMCommand = function(command, parameters) {
        if ($gameSystem.isGm()) { // You'll need to implement this check
            this.sendRequest("/gm/command", {
                command: command,
                parameters: parameters
            }, function(response) {
                console.log("GM command executed:", response);
            });
        }
    };
    
    // Initialize when the game starts
    var _Scene_Boot_start = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function() {
        _Scene_Boot_start.call(this);
        NetworkManager.initialize();
    };
    
    // Hook into player movement
    var _Game_Player_executeMove = Game_Player.prototype.executeMove;
    Game_Player.prototype.executeMove = function(direction) {
        _Game_Player_executeMove.call(this, direction);
        if ($gamePlayer.isMoving()) {
            NetworkManager.sendPlayerPosition(
                $gamePlayer.x,
                $gamePlayer.y,
                $gameMap.mapId()
            );
        }
    };
})();