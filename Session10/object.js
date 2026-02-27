// Khai báo đối tượng\
// const object_name = {
//     key: Value( key đại diện cho tên thuộc tính, value đại diện cho giá trị của thuộc tính)
// }

const user = {
    id: 1,
    userName: "Nguyễn Văn A",
    gender: "Nam",
    email: "nva@gmail.com"
}

//Thao tác lấy dữ liệu từ đối tượng 
// 2.1. Thao tác lấy dữ liệu từ đối tượng
console.log("userName:", user.userName);
console.log("email:", user.email);

// Cách 2:
console.log("id:", user["id"]);
console.log("gender: ", user["gender"]);

//Đọc tất cả các key trong 1 đối tượng
for(const key in user){
    // Lấy ra key
    console.log(key);
    // Lấy ra giá trị của từng key
    console.log("Value: ", user[key]);
}

// Lấy ra danh sách các key của user (kết quả là 1 mảng các loại)
console.log("Danh sách các key: ", Object.keys(user));

// Lấy ra danh sách các value của user (kết quả là 1 mảng các value)
console.log("Danh sách các value: ", Object.values(user));

// Lấy ra danh sách key - value của user
console.log("Danh sách các key, value: ", Object.entries(user));

// Thao tác thêm key - value của đối tượng
user.address = "Thanh Xuân, Hà Nội"
user.dateOfBirth = "11/11/2011"
console.log("user sau khi thêm", user);

// Thao tác cập nhật giá trị 
user.userName = "Lê Văn B" // Thao tác cập nhật
console.log("user sau khi cập nhật", user);

// Thao tác xóa thông tin
delete user.gender
console.log("user sau khi xóa key: ",user);

// Lưu ý: Nếu key và value trùng nhau thì có thể tối giản
const productName = "Cam"
const productId = 10

const product = {
    productId,
    productName,
}

console.log("product: ", product);
console.log("productName: ",product.productName);
console.log("productId: ",product.productId);
// ES6 sử dụng cú pháp destrcuturing để phân rã các key của object
const {id,userName,email,gender} = user;
console.log("id: ",id);
console.log("userName: ",userName);






