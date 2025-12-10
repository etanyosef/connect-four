// the gameboard represents the state of the board
// each square holds a cell
// and we expose a dropToken method to be able to add cells to squares
function gameBoard() {
    const rows = 6;
    const columns = 7;
    const board = [];

    // create a 2d array that will represent the state of the game board
    // for this 2d array, row 0 will represent the top row and
    // column 0 will represent the left-most column.
    // this nested-loop technique is a simple and common way to create a 2d array
    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(cell());
        }
    }

    // this will be the method of getting the entire board that our
    // UI will eventually need to render it
    const getBoard = () => board;

    // in order to drop a token, we need to find what the lowest point of the
    // selected column is, *then* change that cell's value to the player number
    const dropToken = (column, player) => {
        // our board's outermost array represents the row,
        // so we need to loop through the rows, starting at 0;
        // find all the rows that don't have a token, then take the last one,
        // which will represent the bottom-most empty cell
        const availableCells = board.filter( (row) => row[column].getValue() ===0).map(row => row[column]);

        // if no cells make it through the filter,
        // the move is invalid. Stop execution.
        if(!availableCells.length) return;

        // otherwise, i have a valid cell, the last one in the filtered array
        const lowestRow = availableCells.length - 1;
        board[lowestRow][column].addToken(player);
    };

    // this method will be used to print our board to the console
    // it is helpful to see what the board looks like after each turn as we play
    // but we wont need it after we build our UI
    const printBoard = () => {
        const boardWithCellValues = board.map( (row) => row.map( (cell) => cell.getValue() ) );
        console.log(boardWithCellValues);
    };

    // here, we provide an interface for the rest of our
    // application to interact with the board
    return { getBoard, dropToken, printBoard };

}

// A cell represents one "square" on the board and can have one of
// 0: no token is in the square,
// 1: Player One's token,
// 2: Player 2's token

function cell() {
    let value = 0;

    // accept a player's token to change the value of the cell
    const addToken = (player) => {
        value = player;
    };

    // how we will retreive the current value of this cell through closure
    const getValue = () => value;

    return { addToken, getValue };
}

// the gameController will be responsible for controlling the
// flow and state of the game's turns, as well as whether
// anybody has won the game
function gameController(playerOneName = 'Player One', playerTwoName = 'Player Two') {
    const board = gameBoard();

    const players = [
        {
            name: playerOneName,
            token: 1
        },
        {
            name: playerTwoName,
            token: 2
        }
    ];

    let activePlayer = players[0];

    const swithPlayerTurn = () => {
        activePlayer = activePlayer === players[0]? players[1] : players[0];
    };
    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn.`);
    };

    const playRound = (column) => {
        // drop a token for the current player
        console.log(
            `Dropping ${getActivePlayer().name}'s token into column ${column}...`
        );
        board.dropToken(column, getActivePlayer().token);

        // this is where we would check for a winner and handle that logic, such as a win message

        // switch player turn
        swithPlayerTurn();
        printNewRound();
    };

    // initial play game message
    printNewRound();

    // for the console version, we will only use playRound, but we will need
    // getActivePlayer for the UI version
    return { playRound, getActivePlayer, getBoard: board.getBoard }
}

function screenController() {
    const game = gameController();
    const playerTurnDiv = document.querySelector('.turn');
    const boardDiv = document.querySelector('.board');

    const updateScreen = () => {
        // clear the board
        boardDiv.textContent = '';

        // get the newest version of the board and player turn
        const board = game.getBoard();
        const activePlayer = game.getActivePlayer();

        // display player's turn
        playerTurnDiv.textContent = `${activePlayer.name}'s turn...`;

        // render board squares
        board.forEach(row => {
            row.forEach( (cell, index) => {
                // anything clickable should be a button!
                const cellButton = document.createElement('button');
                cellButton.classList.add('cell');
                // create a data attribute to identify the column
                // this makes it easier to pass into our `playRound` function
                cellButton.dataset.column = index;
                cellButton.textContent = cell.getValue();
                boardDiv.appendChild(cellButton);
            });
        });
    }

    // add event listener for the board
    function clickHandlerBoard(e) {
        const selectedColumn = e.target.dataset.column;
        // make sure i've clicked a column and the not the gaps in between
        if (!selectedColumn) return;

        game.playRound(selectedColumn);
        updateScreen();
    }
    boardDiv.addEventListener('click', clickHandlerBoard);

    // initial render
    updateScreen();

    // we don't need to return anything from this module because everything is encapsulated inside
    // this screen controller.
}

screenController();