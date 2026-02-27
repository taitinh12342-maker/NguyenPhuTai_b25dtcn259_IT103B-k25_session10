let squads = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];

let choice;

/**
 * Hàm hiển thị danh sách các cầu thủ
 * @param {*} squads Mảng cầu thủ
 */
const renderPlayer = (squads) => {
    console.info("========= Danh sách cầu thủ =========");
    squads.forEach((player) =>{
        console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
    })
};

/**
 * Hàm thêm cầu thủ
 * @param {*} squads Mảng chứa dánh sách cầu thủ
 * @param {*} player Thông tin cầu thủ cần thêm
 */
const createPlayer = (squads, player) => {
    squads.push(player);
};

/**
 * Hàm tìm kiếm cầu thủ theo id
 * @param {*} squads Danh sách cầu thủ cần tìm kiếm
 * @param {*} id Id cần tìm kiếm
 * @returns Nếu tìm thấy trả đối tượng cầu thủ, nếu không tìm thấy trả về underfined
 */
const searchPlayer = (squads, id) => {
    const findPlayer = squads.find((player) => player.id === id)
    return findPlayer
}

const updateGoals = (squads, id) => {
    //Tìm kiếm vị trí của cầu thủ theo id
    const indexPlayer = squads.findIndex((player) => player.id === id)

    //Kiểm tra điều kiện xem cầu thủ có tồn tại không?
    if(indexPlayer !== -1){

        const newGoals = +prompt("Nhập số bàn thắng mới")
        // Cập nhật bàn thắng của cầu thủ nằm ở vị trí indexPlayer
        squads[indexPlayer].goals = newGoals
        // In ra thông báo
        alert("Cập nhật bàn thắng của cầu thủ thành công")
    }else{
        console.log("Không tìm thấy cầu thủ");
        
    }
}

do {
    choice = +prompt(
        `--- FOOTBALL MANAGER PRO ---
        1. Xem đội hình
        2. Thêm cầu thủ
        3. Tìm kiếm (theo ID)
        4. Cập nhật bàn thắng
        5. Xóa cầu thủ (Chuyển nhượng)
        0. Thoát`,
    );

    switch (choice) {
        case 1:
            renderPlayer(squads);
            break;
         case 2:
            // Lấy thông tìn từ người dùng
            const name = prompt("Nhập tên cầu thủ: ");
            const position = prompt("Nhập thên vị trí: ");
            const goals = +prompt("Nhập số bàn thắng: ");
            const id = squads.length + 1;

            // Validate dữ liệu

            // Gom các dữ liệu từ người dùng thành 1 đối tượng
            const newPlayer = {
                id,
                name,
                position,
                goals,
            };

            // Gọi hàm thêm mới
            createPlayer(squads, newPlayer);
            // HIện thị thồng báo thêm thành công
            alert("Thêm cầu thủ thành công");
            break;
        case 3:
            const playerIdSearch = +prompt("Nhập Id cần tìm kiếm");

            const resultSearch = searchPlayer(squads, playerInSearch)

            if(resultSearch) {
                 console.log(`Mã ${resultSearch.id} - ${resultSearch.name} (${resultSearch.position}): ${resultSearch.goals} bàn`);
            }
            break;
        case 4:
            const playerIdUpdateGoals = +prompt("Nhập id cầu thủ cần cập nhật bàn thắng")
            updateGoals(squads)
            break;
        case 5:

            break;
        case 0:
            alert("Thoát chương trình");
            break;
        default:
            alert("Lựa chọn không hợp lệ. Vui lòng chọn lại!");
            break;
    }
} while (choice !== 0);
