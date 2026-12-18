(function () {
  window.OOP_DATA = window.OOP_DATA || {};

  window.OOP_DATA.liveTweaks = [
    {
      title: "1. Sắp xếp danh sách tăng / giảm dần",
      desc: "Thầy cô hay yêu cầu: 'Sắp xếp 3 (hoặc N) đối tượng tăng dần/giảm dần theo lương/giá vé rồi in ra'.",
      code: `// Thêm ngay sau phần hiển thị danh sách (Bubble Sort)
for (int i = 0; i < ds.length - 1; i++) {
    for (int j = i + 1; j < ds.length; j++) {
        // Tăng dần: dùng > | Giảm dần: đổi thành <
        if (ds[i].tinhLuong() > ds[j].tinhLuong()) {
            GiaoVien tmp = ds[i];
            ds[i] = ds[j];
            ds[j] = tmp;
        }
    }
}
System.out.println("=== SAU KHI SAP XEP ===");
for (GiaoVien x : ds) x.hienThi();`
    },
    {
      title: "2. Lọc đối tượng theo điều kiện",
      desc: "Ví dụ: 'In ra các xe có số chỗ > 30' hoặc 'Các giáo viên có lương > 10 triệu'.",
      code: `System.out.println("=== DANH SACH THOA DIEU KIEN ===");
boolean co = false;
for (int i = 0; i < ds.length; i++) {
    if (ds[i].tinhLuong() > 10000000) {
        ds[i].hienThi();
        co = true;
    }
}
if (!co) System.out.println("Khong co doi tuong nao!");`
    },
    {
      title: "3. Đổi từ 3 phần tử cố định sang N phần tử",
      desc: "Khi thầy cô hỏi: 'Nếu muốn nhập số lượng N tùy ý từ bàn phím thì sửa ở đâu?'",
      code: `System.out.print("Nhap so luong N: ");
int n = Integer.parseInt(sc.nextLine());
GiaoVien[] ds = new GiaoVien[n];
// Các vòng for bên dưới đổi số 3 thành ds.length (hoặc n)`
    },
    {
      title: "4. Tìm kiếm theo tên / mã (String)",
      desc: "Thầy cô hay hỏi: 'Tìm giáo viên có họ tên hoặc xe có biển số nhập từ bàn phím'.",
      code: `System.out.print("Nhap ten can tim: ");
String key = sc.nextLine();
for (int i = 0; i < ds.length; i++) {
    // Lưu ý: So sánh chuỗi PHẢI dùng .equalsIgnoreCase(), KHÔNG dùng ==
    if (ds[i].getHoTen().equalsIgnoreCase(key)) {
        ds[i].hienThi();
    }
}`
    }
  ];

  window.OOP_DATA.oralQuestions = [
    {
      id: "o1",
      type: "code",
      question: "Tại sao trong hàm `nhap()` em dùng `Integer.parseInt(sc.nextLine())` mà không dùng `sc.nextInt()`?",
      answer: "Vì `sc.nextInt()` chỉ đọc số mà **không đọc ký tự xuống dòng (`\\n`)** còn sót lại trong bộ đệm. Nếu sau đó gọi `sc.nextLine()` để nhập chuỗi (như họ tên, đơn vị), lệnh `nextLine()` sẽ đọc nhầm ký tự `\\n` đó và bị **trôi lệnh** (bỏ qua bước nhập chuỗi). Dùng `sc.nextLine()` rồi ép kiểu sẽ đọc trọn vẹn cả dòng, không bao giờ bị trôi lệnh."
    },
    {
      id: "o2",
      type: "code",
      question: "Trong `main`, em viết `ds[i] = new XeKhach();`. Nếu em xóa constructor không tham số `public XeKhach(){}` trong lớp `XeKhach` thì chuyện gì xảy ra?",
      answer: "Chương trình sẽ bị **lỗi biên dịch (Compile Error)** tại dòng `new XeKhach()`. Lý do: Khi lớp đã tự định nghĩa một constructor có tham số (`public XeKhach(String, ...)`), Java sẽ **không tự tạo** constructor mặc định không tham số nữa."
    },
    {
      id: "o3",
      type: "code",
      question: "Tại sao các thuộc tính (`bienSo`, `hoTen`, `giaVe`...) em đều khai báo là `private`? Nếu đổi thành `public` thì sao?",
      answer: "Khai báo `private` để đảm bảo **tính đóng gói (Encapsulation)** — che giấu dữ liệu, không cho bên ngoài tự ý sửa trực tiếp làm sai lệch dữ liệu (ví dụ gán `giaVe = -5000`). Nếu muốn đọc/sửa từ bên ngoài phải đi qua hàm `getter`/`setter` để kiểm soát (validate)."
    },
    {
      id: "o4",
      type: "code",
      question: "Từ khóa `this` trong `this.bienSo = bienSo;` có ý nghĩa gì? Nếu bỏ `this.` viết `bienSo = bienSo;` thì sao?",
      answer: "`this` đại diện cho **đối tượng hiện tại**. Khi tên tham số trùng với tên thuộc tính, `this.bienSo` chỉ thuộc tính của đối tượng, còn `bienSo` là tham số truyền vào. Nếu bỏ `this.`, tham số tự gán cho chính nó, còn thuộc tính của đối tượng vẫn bị giữ nguyên giá trị mặc định (`null` hoặc `0`)."
    },
    {
      id: "o5",
      type: "code",
      question: "Tại sao trong `main`, dòng `XeKhach[] ds = new XeKhach[3];` chạy xong vẫn chưa thể gọi `ds[0].nhap(sc)` ngay mà phải `ds[i] = new XeKhach()`?",
      answer: "Vì `new XeKhach[3]` mới chỉ cấp phát một **mảng chứa 3 ô tham chiếu** (lúc này cả 3 ô đều đang là `null`), chưa tạo đối tượng `XeKhach` thực tế nào. Nếu gọi `ds[0].nhap(sc)` ngay sẽ bị lỗi `NullPointerException`."
    },
    {
      id: "o6",
      type: "code",
      question: "Trong `main`, vì sao so sánh chuỗi tìm kiếm em dùng `.equals()` hoặc `.equalsIgnoreCase()` mà không dùng `==`?",
      answer: "Vì `String` là kiểu đối tượng (tham chiếu). Toán tử `==` so sánh **địa chỉ ô nhớ** của 2 biến, còn `.equals()` so sánh **nội dung ký tự** bên trong chuỗi. Chuỗi nhập từ `Scanner` tạo ra đối tượng mới trên Heap nên dùng `==` sẽ trả về `false` dù nội dung giống nhau."
    },
    {
      id: "o7",
      type: "code",
      question: "Nếu bài yêu cầu in ra **TẤT CẢ** các xe có giá vé thấp nhất (trường hợp có 2 xe cùng giá vé thấp nhất) thì em sửa thế nào?",
      answer: "Bước 1: Chạy vòng `for` tìm giá trị `minGia` (số nhỏ nhất). Bước 2: Chạy thêm một vòng `for` nữa, hễ `ds[i].getGiaVe() == minGia` thì gọi `ds[i].hienThi()`."
    },
    {
      id: "o8",
      type: "code",
      question: "Tại sao hàm `main` bắt buộc phải có từ khóa `static`?",
      answer: "Vì khi chương trình bắt đầu chạy, JVM chưa tạo bất kỳ đối tượng nào của lớp `Main`. Nhờ có `static`, JVM có thể gọi trực tiếp `Main.main(...)` thông qua tên lớp mà không cần `new Main()`."
    },
    {
      id: "o9",
      type: "theory",
      question: "Hãy nêu 4 tính chất cơ bản của Lập trình Hướng đối tượng (OOP)?",
      answer: "1. **Đóng gói (Encapsulation)**: Gói dữ liệu và phương thức vào lớp, dùng `private` + `getter/setter`.\n2. **Kế thừa (Inheritance)**: Lớp con dùng lại và mở rộng thuộc tính/phương thức của lớp cha qua `extends`.\n3. **Đa hình (Polymorphism)**: Cùng một hành động nhưng thể hiện khác nhau (Overloading lúc biên dịch, Overriding lúc chạy).\n4. **Trừu tượng (Abstraction)**: Ẩn chi tiết cài đặt phức tạp, chỉ đưa ra khung giao diện qua `abstract class` hoặc `interface`."
    },
    {
      id: "o10",
      type: "theory",
      question: "Phân biệt giữa Class (Lớp) và Object (Đối tượng)?",
      answer: "**Class** là bản thiết kế/khuôn mẫu mô tả các thuộc tính và hành vi chung (ví dụ: bản thiết kế `XeKhach`). **Object** là một thực thể cụ thể được tạo ra từ khuôn mẫu đó bằng từ khóa `new` và chiếm bộ nhớ trên Heap (ví dụ: chiếc xe biển số `29A-12345`)."
    },
    {
      id: "o11",
      type: "theory",
      question: "Constructor khác phương thức (Method) bình thường ở những điểm nào?",
      answer: "1. Constructor có tên **trùng hệt tên lớp**.\n2. Constructor **không có kiểu trả về** (kể cả `void`).\n3. Constructor tự động được gọi khi dùng `new` để khởi tạo đối tượng, còn method chỉ chạy khi được gọi tường minh."
    },
    {
      id: "o12",
      type: "theory",
      question: "Phân biệt Overloading (Nạp chồng) và Overriding (Ghi đè)?",
      answer: "• **Overloading**: Trong **cùng một lớp**, các hàm cùng tên nhưng **khác danh sách tham số** (số lượng hoặc kiểu). Ví dụ: `XeKhach()` và `XeKhach(4 tham số)`.\n• **Overriding**: Giữa **lớp cha và lớp con**, hàm ở lớp con có **cùng tên, giống hệt tham số** với lớp cha để viết lại hành vi riêng."
    },
    {
      id: "o13",
      type: "theory",
      question: "Phân biệt `abstract class` và `interface` trong Java?",
      answer: "• **Abstract Class**: Dùng `extends` (chỉ kế thừa 1 lớp), **có constructor**, có thể chứa cả phương thức thường và `abstract`, dùng cho quan hệ **IS-A**.\n• **Interface**: Dùng `implements` (có thể thực thi nhiều interface), **không có constructor**, thuộc tính mặc định là `public static final`, dùng để mô tả khả năng (**CAN-DO**)."
    },
    {
      id: "o14",
      type: "theory",
      question: "Từ khóa `super` dùng để làm gì?",
      answer: "`super` dùng trong lớp con để tham chiếu đến lớp cha trực tiếp: `super(...)` gọi constructor của lớp cha (phải đặt ở dòng đầu tiên), hoặc `super.tenPhuongThuc()` / `super.tenThuocTinh` gọi thành viên lớp cha khi bị lớp con ghi đè hoặc che khuất."
    },
    {
      id: "o15",
      type: "theory",
      question: "Biến `static` khác biến thông thường (instance) như thế nào?",
      answer: "Biến thông thường tạo bản sao riêng cho **mỗi đối tượng** (`new` bao nhiêu lần có bấy nhiêu bản). Biến `static` thuộc về **Lớp**, chỉ có **1 bản duy nhất dùng chung** cho mọi đối tượng của lớp đó."
    },
    {
      id: "o16",
      type: "theory",
      question: "Sự khác nhau giữa mảng tĩnh (`XeKhach[]`) và `ArrayList<XeKhach>`?",
      answer: "Mảng tĩnh (`XeKhach[]`) có **kích thước cố định** ngay khi khởi tạo, truy cập nhanh qua chỉ số `[i]`. `ArrayList<XeKhach>` có **kích thước co giãn linh hoạt**, hỗ trợ sẵn các hàm `.add()`, `.remove()`, `.size()` rất tiện khi không biết trước số lượng phần tử."
    }
  ];
})();
