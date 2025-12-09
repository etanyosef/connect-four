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
            board[i].push(Cell());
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
    }

    
}