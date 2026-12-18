// 50 Đề tự luận chuẩn Java OOP + Generator đồng nhất cấu trúc
(function () {
  const q1Templates = {
    hoanHao_tongLe: {
      tag: "Số học",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương X. Kiểm tra xem X có phải là số hoàn hảo hay không. Tính tổng các số nguyên dương lẻ nhỏ hơn X. Hiển thị các kết quả ra màn hình.",
      hint: "• Số hoàn hảo là số có tổng các ước thực sự (1..X/2) bằng chính nó (vd: 6 = 1 + 2 + 3).<br>• Dùng vòng <code>for (int i = 1; i &lt;= x / 2; i++)</code> kiểm tra <code>x % i == 0</code> để cộng dồn ước.<br>• Dùng vòng <code>for (int i = 1; i &lt; x; i += 2)</code> để tính tổng các số lẻ nhỏ hơn X.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        int tongUoc = 0;
        for (int i = 1; i <= x / 2; i++) {
            if (x % i == 0) tongUoc += i;
        }
        System.out.println(x + (x > 0 && tongUoc == x ? " la so hoan hao." : " khong phai so hoan hao."));

        int tongLe = 0;
        for (int i = 1; i < x; i += 2) tongLe += i;
        System.out.println("Tong cac so le nho hon " + x + " la: " + tongLe);
    }
}`
    },
    mangThuc_max: {
      tag: "Mảng",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương N, sau đó nhập một mảng gồm N phần tử là các số thập phân. Hiển thị mảng vừa nhập. Tìm phần tử lớn nhất trong mảng vừa nhập, hiển thị kết quả ra màn hình.",
      hint: "• Khai báo mảng số thập phân: <code>double[] a = new double[n];</code> và nhập bằng <code>sc.nextDouble()</code>.<br>• Tìm Max: gán <code>double max = a[0];</code> rồi duyệt <code>for</code>, nếu <code>a[i] &gt; max</code> thì cập nhật <code>max = a[i]</code>.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong N: ");
        int n = sc.nextInt();

        double[] a = new double[n];
        for (int i = 0; i < n; i++) {
            System.out.print("a[" + i + "] = ");
            a[i] = sc.nextDouble();
        }

        System.out.print("Mang vua nhap: ");
        double max = a[0];
        for (int i = 0; i < n; i++) {
            System.out.print(a[i] + "  ");
            if (a[i] > max) max = a[i];
        }
        System.out.println("\\nPhan tu lon nhat: " + max);
    }
}`
    },
    nguyenTo_demUoc: {
      tag: "Số học",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương X. Kiểm tra xem X có phải là số nguyên tố hay không. Đếm xem X có bao nhiêu ước số nguyên dương. Hiển thị các kết quả ra màn hình.",
      hint: "• Duyệt <code>i</code> từ <code>1</code> đến <code>X</code>, nếu <code>X % i == 0</code> thì tăng <code>demUoc++</code>.<br>• Số nguyên tố là số có đúng <code>demUoc == 2</code> (chỉ chia hết cho 1 và chính nó).",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        int demUoc = 0;
        for (int i = 1; i <= x; i++) {
            if (x % i == 0) demUoc++;
        }
        System.out.println(x + (demUoc == 2 ? " la so nguyen to." : " khong phai so nguyen to."));
        System.out.println("So uoc cua " + x + " la: " + demUoc);
    }
}`
    },
    mangNguyen_tongChanTBC: {
      tag: "Mảng",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương N, sau đó nhập một mảng gồm N phần tử là các số nguyên. Hiển thị mảng vừa nhập. Tính tổng các phần tử chẵn và trung bình cộng của mảng, hiển thị các kết quả ra màn hình.",
      hint: "• Khai báo <code>int[] a = new int[n];</code>.<br>• Trong vòng lặp cộng dồn <code>tong += a[i]</code> và kiểm tra <code>if (a[i] % 2 == 0) tongChan += a[i]</code>.<br>• Trung bình cộng nhớ ép kiểu <code>(double) tong / n</code> để không bị chia nguyên mất phần thập phân.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong N: ");
        int n = sc.nextInt();

        int[] a = new int[n];
        int tong = 0, tongChan = 0;
        for (int i = 0; i < n; i++) {
            System.out.print("a[" + i + "] = ");
            a[i] = sc.nextInt();
            tong += a[i];
            if (a[i] % 2 == 0) tongChan += a[i];
        }

        System.out.print("Mang vua nhap: ");
        for (int x : a) System.out.print(x + "  ");
        System.out.println("\\nTong chan: " + tongChan);
        System.out.println("Trung binh cong: " + ((double) tong / n));
    }
}`
    },
    doiXung_tongChuSo: {
      tag: "Số học",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương X. Kiểm tra xem X có phải là số đối xứng hay không. Tính tổng các chữ số của X. Hiển thị các kết quả ra màn hình.",
      hint: "• Dùng biến tạm <code>temp = x</code> và vòng <code>while (temp &gt; 0)</code>.<br>• Lấy chữ số cuối: <code>d = temp % 10</code>, ghép số đảo: <code>dao = dao * 10 + d</code>, cộng <code>tongCS += d</code>, rồi <code>temp /= 10</code>.<br>• Nếu <code>x == dao</code> thì là số đối xứng.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        int temp = x, dao = 0, tongCS = 0;
        while (temp > 0) {
            int d = temp % 10;
            dao = dao * 10 + d;
            tongCS += d;
            temp /= 10;
        }
        System.out.println(x + (x == dao ? " la so doi xung." : " khong phai so doi xung."));
        System.out.println("Tong cac chu so: " + tongCS);
    }
}`
    },
    chinhPhuong_tongChan: {
      tag: "Số học",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương X. Kiểm tra xem X có phải là số chính phương hay không. Tính tổng các số nguyên dương chẵn nhỏ hơn hoặc bằng X. Hiển thị các kết quả ra màn hình.",
      hint: "• Số chính phương: lấy <code>int can = (int) Math.sqrt(x);</code> rồi kiểm tra <code>can * can == x</code>.<br>• Tổng các số chẵn: duyệt <code>for (int i = 2; i &lt;= x; i += 2)</code>.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        int can = (int) Math.sqrt(x);
        System.out.println(x + (can * can == x ? " la so chinh phuong." : " khong phai so chinh phuong."));

        int tongChan = 0;
        for (int i = 2; i <= x; i += 2) tongChan += i;
        System.out.println("Tong cac so chan <= " + x + " la: " + tongChan);
    }
}`
    },
    mangThuc_minDemDuong: {
      tag: "Mảng",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương N, sau đó nhập một mảng gồm N phần tử là các số thập phân. Hiển thị mảng vừa nhập. Tìm phần tử nhỏ nhất và đếm số phần tử dương trong mảng, hiển thị các kết quả ra màn hình.",
      hint: "• Gán <code>double min = a[0];</code> và <code>int demDuong = 0;</code>.<br>• Duyệt mảng: nếu <code>v &lt; min</code> thì cập nhật <code>min</code>; nếu <code>v &gt; 0</code> thì <code>demDuong++</code>.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong N: ");
        int n = sc.nextInt();

        double[] a = new double[n];
        for (int i = 0; i < n; i++) {
            System.out.print("a[" + i + "] = ");
            a[i] = sc.nextDouble();
        }

        double min = a[0];
        int demDuong = 0;
        System.out.print("Mang vua nhap: ");
        for (double v : a) {
            System.out.print(v + "  ");
            if (v < min) min = v;
            if (v > 0) demDuong++;
        }
        System.out.println("\\nPhan tu nho nhat: " + min);
        System.out.println("So phan tu duong: " + demDuong);
    }
}`
    },
    giaiThua_tongNghichDao: {
      tag: "Số học",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương N. Tính N! (giai thừa của N) và tổng S = 1 + 1/2 + ... + 1/N. Hiển thị các kết quả ra màn hình.",
      hint: "• Dùng <code>long gt = 1;</code> (tránh tràn số) và <code>double s = 0;</code>.<br>• Duyệt <code>i</code> từ <code>1</code> đến <code>N</code>: <code>gt *= i;</code> và <code>s += 1.0 / i;</code> (lưu ý dùng <code>1.0</code> chứ không dùng <code>1 / i</code>).",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong N: ");
        int n = sc.nextInt();

        long gt = 1;
        double s = 0;
        for (int i = 1; i <= n; i++) {
            gt *= i;
            s += 1.0 / i;
        }
        System.out.println(n + "! = " + gt);
        System.out.println("Tong S = " + s);
    }
}`
    },
    mangNguyen_chiaHet3Va5: {
      tag: "Mảng",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương N, sau đó nhập một mảng gồm N phần tử là các số nguyên. Hiển thị mảng vừa nhập. Đếm các phần tử chia hết cho 3 hoặc 5 và tìm phần tử lớn nhất trong mảng, hiển thị các kết quả ra màn hình.",
      hint: "• Điều kiện chia hết cho 3 hoặc 5: <code>if (v % 3 == 0 || v % 5 == 0) dem++;</code>.<br>• Tìm Max bằng cách gán <code>max = a[0]</code> rồi so sánh từng phần tử.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong N: ");
        int n = sc.nextInt();

        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            System.out.print("a[" + i + "] = ");
            a[i] = sc.nextInt();
        }

        int dem = 0, max = a[0];
        System.out.print("Mang vua nhap: ");
        for (int v : a) {
            System.out.print(v + "  ");
            if (v % 3 == 0 || v % 5 == 0) dem++;
            if (v > max) max = v;
        }
        System.out.println("\\nSo phan tu chia het cho 3 hoac 5: " + dem);
        System.out.println("Gia tri lon nhat: " + max);
    }
}`
    },
    fibonacci_tong: {
      tag: "Số học",
      prompt: "Viết chương trình cho phép người dùng nhập từ bàn phím một số nguyên dương N. In ra N số Fibonacci đầu tiên và tính tổng của chúng. Hiển thị kết quả ra màn hình.",
      hint: "• Khởi tạo <code>long a = 1, b = 1, tong = 0;</code>.<br>• Mỗi bước trong vòng <code>for (1..N)</code>: in <code>a</code>, cộng <code>tong += a</code>, tính số kế tiếp <code>c = a + b</code>, rồi dời <code>a = b; b = c;</code>.",
      code: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap N: ");
        int n = sc.nextInt();

        long a = 1, b = 1, tong = 0;
        System.out.print("Day Fibonacci: ");
        for (int i = 1; i <= n; i++) {
            System.out.print(a + "  ");
            tong += a;
            long c = a + b;
            a = b;
            b = c;
        }
        System.out.println("\\nTong N so Fibonacci: " + tong);
    }
}`
    }
  };

  function cap(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function parseLineExpr(type) {
    if (type === "int") return "Integer.parseInt(sc.nextLine())";
    if (type === "float") return "Float.parseFloat(sc.nextLine())";
    return "sc.nextLine()";
  }

  function buildClassCode(spec) {
    const [f1, f2, f3, f4] = spec.fields;
    const fieldsDecl = spec.fields.map((f) => `    private ${f.type} ${f.name};`).join("\n");
    const ctorParams = spec.fields.map((f) => `${f.type} ${f.name}`).join(", ");
    const ctorAssign = spec.fields.map((f) => `        this.${f.name} = ${f.name};`).join("\n");
    const gettersSetters = spec.fields
      .map(
        (f) =>
          `    public ${f.type} get${cap(f.name)}() { return ${f.name}; }\n` +
          `    public void set${cap(f.name)}(${f.type} ${f.name}) { this.${f.name} = ${f.name}; }`
      )
      .join("\n\n");

    const nhapBody = spec.fields
      .map(
        (f) =>
          `        System.out.print("Nhap ${f.label}: ");\n` +
          `        this.${f.name} = ${parseLineExpr(f.type)};`
      )
      .join("\n");

    const hienThiExpr =
      spec.fields.map((f) => `"${f.label}: " + ${f.name}`).join(' + " | " + ') +
      ` + " | ${spec.calcLabel}: " + ${spec.calcName}()`;

    const cmpOp = spec.mode === "min" ? "<" : ">";
    const cmpMethod = spec.compareMethod || `${spec.calcName}()`;
    const resultTitle = spec.mode === "min" ? "THAP NHAT" : "CAO NHAT";

    return `import java.util.Scanner;

class ${spec.cls} {
${fieldsDecl}

    public ${spec.cls}() {}

    public ${spec.cls}(${ctorParams}) {
${ctorAssign}
    }

${gettersSetters}

    public float ${spec.calcName}() {
        return ${spec.formula};
    }

    public void nhap(Scanner sc) {
${nhapBody}
    }

    public void hienThi() {
        System.out.println(${hienThiExpr});
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ${spec.cls}[] ds = new ${spec.cls}[3];

        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap ${spec.vnName} thu " + (i + 1) + " ---");
            ds[i] = new ${spec.cls}();
            ds[i].nhap(sc);
        }

        System.out.println("=== DANH SACH ${spec.vnName.toUpperCase()} ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        ${spec.cls} kq = ds[0];
        for (int i = 1; i < 3; i++) {
            if (ds[i].${cmpMethod} ${cmpOp} kq.${cmpMethod}) {
                kq = ds[i];
            }
        }
        System.out.println("=== ${spec.vnName.toUpperCase()} CO ${spec.searchLabel.toUpperCase()} ${resultTitle} ===");
        kq.hienThi();
    }
}`;
  }

  // 50 đề (2 đề gốc + 48 đề phát triển theo đúng 1 khuôn)
  const examSpecs = [
    {
      id: "de-01",
      badge: "Đề gốc 1",
      q1Key: "hoanHao_tongLe",
      cls: "XeKhach",
      vnName: "xe khach",
      fields: [
        { type: "String", name: "bienSo", label: "Bien so" },
        { type: "String", name: "taiXe", label: "Tai xe" },
        { type: "int", name: "soCho", label: "So cho" },
        { type: "float", name: "giaVe", label: "Gia ve" }
      ],
      calcName: "tinhThue",
      calcLabel: "Thue",
      formula: "giaVe * 0.05f",
      compareMethod: "getGiaVe()",
      searchLabel: "gia ve",
      mode: "min"
    },
    {
      id: "de-02",
      badge: "Đề gốc 2",
      q1Key: "mangThuc_max",
      cls: "GiaoVien",
      vnName: "giao vien",
      fields: [
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "namSinh", label: "Nam sinh" },
        { type: "String", name: "donVi", label: "Don vi" },
        { type: "float", name: "heSoLuong", label: "He so luong" }
      ],
      calcName: "tinhLuong",
      calcLabel: "Luong",
      formula: "heSoLuong * 1490000",
      searchLabel: "luong",
      mode: "max"
    },
    {
      id: "de-03",
      badge: "Đề 3",
      q1Key: "nguyenTo_demUoc",
      cls: "SinhVien",
      vnName: "sinh vien",
      fields: [
        { type: "String", name: "maSV", label: "Ma SV" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "float", name: "diemToan", label: "Diem Toan" },
        { type: "float", name: "diemVan", label: "Diem Van" }
      ],
      calcName: "tinhDTB",
      calcLabel: "DTB",
      formula: "(diemToan + diemVan) / 2.0f",
      searchLabel: "DTB",
      mode: "max"
    },
    {
      id: "de-04",
      badge: "Đề 4",
      q1Key: "mangNguyen_tongChanTBC",
      cls: "SanPham",
      vnName: "san pham",
      fields: [
        { type: "String", name: "maSP", label: "Ma SP" },
        { type: "String", name: "tenSP", label: "Ten SP" },
        { type: "int", name: "soLuong", label: "So luong" },
        { type: "float", name: "donGia", label: "Don gia" }
      ],
      calcName: "tinhThanhTien",
      calcLabel: "Thanh tien",
      formula: "soLuong * donGia",
      searchLabel: "thanh tien",
      mode: "min"
    },
    {
      id: "de-05",
      badge: "Đề 5",
      q1Key: "doiXung_tongChuSo",
      cls: "NhanVien",
      vnName: "nhan vien",
      fields: [
        { type: "String", name: "maNV", label: "Ma NV" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "ngayCong", label: "Ngay cong" },
        { type: "float", name: "luongNgay", label: "Luong ngay" }
      ],
      calcName: "tinhLuong",
      calcLabel: "Thuc nhan",
      formula: "ngayCong * luongNgay + (ngayCong >= 26 ? 500000 : 0)",
      searchLabel: "luong",
      mode: "max"
    },
    {
      id: "de-06",
      badge: "Đề 6",
      q1Key: "chinhPhuong_tongChan",
      cls: "KhachHang",
      vnName: "khach hang",
      fields: [
        { type: "String", name: "maKH", label: "Ma KH" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soDienCu", label: "So cu" },
        { type: "int", name: "soDienMoi", label: "So moi" }
      ],
      calcName: "tinhTienDien",
      calcLabel: "Tien dien",
      formula: "(soDienMoi - soDienCu) * 2500.0f",
      searchLabel: "tien dien",
      mode: "max"
    },
    {
      id: "de-07",
      badge: "Đề 7",
      q1Key: "mangThuc_minDemDuong",
      cls: "Sach",
      vnName: "sach",
      fields: [
        { type: "String", name: "maSach", label: "Ma sach" },
        { type: "String", name: "tenSach", label: "Ten sach" },
        { type: "int", name: "soTrang", label: "So trang" },
        { type: "float", name: "giaBia", label: "Gia bia" }
      ],
      calcName: "tinhGiaBan",
      calcLabel: "Gia sau giam 10%",
      formula: "giaBia * 0.9f",
      searchLabel: "gia ban",
      mode: "min"
    },
    {
      id: "de-08",
      badge: "Đề 8",
      q1Key: "giaiThua_tongNghichDao",
      cls: "MayTinh",
      vnName: "may tinh",
      fields: [
        { type: "String", name: "maMay", label: "Ma may" },
        { type: "String", name: "hangSX", label: "Hang SX" },
        { type: "int", name: "ramGB", label: "RAM (GB)" },
        { type: "float", name: "giaGoc", label: "Gia goc" }
      ],
      calcName: "tinhGiaVAT",
      calcLabel: "Gia gom VAT",
      formula: "giaGoc * 1.1f",
      searchLabel: "gia VAT",
      mode: "max"
    },
    {
      id: "de-09",
      badge: "Đề 9",
      q1Key: "mangNguyen_chiaHet3Va5",
      cls: "DienThoai",
      vnName: "dien thoai",
      fields: [
        { type: "String", name: "imei", label: "IMEI" },
        { type: "String", name: "tenMay", label: "Ten may" },
        { type: "int", name: "boNho", label: "Bo nho (GB)" },
        { type: "float", name: "giaBan", label: "Gia ban" }
      ],
      calcName: "tinhKhuyenMai",
      calcLabel: "Tien giam 5%",
      formula: "giaBan * 0.05f",
      compareMethod: "getGiaBan()",
      searchLabel: "gia ban",
      mode: "min"
    },
    {
      id: "de-10",
      badge: "Đề 10",
      q1Key: "fibonacci_tong",
      cls: "HoaDon",
      vnName: "hoa don",
      fields: [
        { type: "String", name: "soHD", label: "So HD" },
        { type: "String", name: "khachHang", label: "Khach hang" },
        { type: "int", name: "soLuong", label: "So luong" },
        { type: "float", name: "donGia", label: "Don gia" }
      ],
      calcName: "tinhTongTien",
      calcLabel: "Tong tien (+8% VAT)",
      formula: "soLuong * donGia * 1.08f",
      searchLabel: "tong tien",
      mode: "max"
    },
    {
      id: "de-11",
      badge: "Đề 11",
      q1Key: "hoanHao_tongLe",
      cls: "TaiKhoan",
      vnName: "tai khoan",
      fields: [
        { type: "String", name: "soTK", label: "So TK" },
        { type: "String", name: "chuTK", label: "Chu TK" },
        { type: "int", name: "soThangGui", label: "So thang gui" },
        { type: "float", name: "soDu", label: "So du" }
      ],
      calcName: "tinhTienLai",
      calcLabel: "Tien lai (0.5%/thang)",
      formula: "soDu * 0.005f * soThangGui",
      searchLabel: "tien lai",
      mode: "max"
    },
    {
      id: "de-12",
      badge: "Đề 12",
      q1Key: "mangThuc_max",
      cls: "BenhNhan",
      vnName: "benh nhan",
      fields: [
        { type: "String", name: "maBN", label: "Ma BN" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soNgayNamVien", label: "So ngay nam vien" },
        { type: "float", name: "vienPhiNgay", label: "Vien phi/ngay" }
      ],
      calcName: "tinhTongVienPhi",
      calcLabel: "Tong vien phi",
      formula: "soNgayNamVien * vienPhiNgay",
      searchLabel: "vien phi",
      mode: "max"
    },
    {
      id: "de-13",
      badge: "Đề 13",
      q1Key: "nguyenTo_demUoc",
      cls: "BacSi",
      vnName: "bac si",
      fields: [
        { type: "String", name: "maBS", label: "Ma BS" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soCaTruc", label: "So ca truc" },
        { type: "float", name: "luongCoBan", label: "Luong co ban" }
      ],
      calcName: "tinhThuNhap",
      calcLabel: "Thu nhap",
      formula: "luongCoBan + soCaTruc * 350000",
      searchLabel: "thu nhap",
      mode: "max"
    },
    {
      id: "de-14",
      badge: "Đề 14",
      q1Key: "mangNguyen_tongChanTBC",
      cls: "CongNhan",
      vnName: "cong nhan",
      fields: [
        { type: "String", name: "maCN", label: "Ma CN" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soSanPham", label: "So san pham" },
        { type: "float", name: "donGiaSP", label: "Don gia SP" }
      ],
      calcName: "tinhLuong",
      calcLabel: "Luong khoan",
      formula: "soSanPham * donGiaSP",
      searchLabel: "luong",
      mode: "min"
    },
    {
      id: "de-15",
      badge: "Đề 15",
      q1Key: "doiXung_tongChuSo",
      cls: "PhongTro",
      vnName: "phong tro",
      fields: [
        { type: "String", name: "maPhong", label: "Ma phong" },
        { type: "String", name: "nguoiThue", label: "Nguoi thue" },
        { type: "int", name: "soDien", label: "So dien" },
        { type: "float", name: "giaPhong", label: "Gia phong" }
      ],
      calcName: "tinhTongTien",
      calcLabel: "Tong tien phong",
      formula: "giaPhong + soDien * 3500",
      searchLabel: "tong tien",
      mode: "min"
    },
    {
      id: "de-16",
      badge: "Đề 16",
      q1Key: "chinhPhuong_tongChan",
      cls: "VeMayBay",
      vnName: "ve may bay",
      fields: [
        { type: "String", name: "maVe", label: "Ma ve" },
        { type: "String", name: "hanhKhach", label: "Hanh khach" },
        { type: "int", name: "hanhLyKg", label: "Hanh ly (kg)" },
        { type: "float", name: "giaVe", label: "Gia ve" }
      ],
      calcName: "tinhTongVe",
      calcLabel: "Tong tien ve",
      formula: "giaVe + hanhLyKg * 50000",
      searchLabel: "tong tien ve",
      mode: "max"
    },
    {
      id: "de-17",
      badge: "Đề 17",
      q1Key: "mangThuc_minDemDuong",
      cls: "KhoaHoc",
      vnName: "khoa hoc",
      fields: [
        { type: "String", name: "maKH", label: "Ma khoa hoc" },
        { type: "String", name: "tenKH", label: "Ten khoa hoc" },
        { type: "int", name: "soTinChi", label: "So tin chi" },
        { type: "float", name: "hocPhiTinChi", label: "Hoc phi/TC" }
      ],
      calcName: "tinhHocPhi",
      calcLabel: "Tong hoc phi",
      formula: "soTinChi * hocPhiTinChi",
      searchLabel: "hoc phi",
      mode: "max"
    },
    {
      id: "de-18",
      badge: "Đề 18",
      q1Key: "giaiThua_tongNghichDao",
      cls: "GiangVien",
      vnName: "giang vien",
      fields: [
        { type: "String", name: "maGV", label: "Ma GV" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soTietDay", label: "So tiet day" },
        { type: "float", name: "thuLaoTiet", label: "Thu lao/tiet" }
      ],
      calcName: "tinhThuLao",
      calcLabel: "Tong thu lao",
      formula: "soTietDay * thuLaoTiet",
      searchLabel: "thu lao",
      mode: "max"
    },
    {
      id: "de-19",
      badge: "Đề 19",
      q1Key: "mangNguyen_chiaHet3Va5",
      cls: "HocSinh",
      vnName: "hoc sinh",
      fields: [
        { type: "String", name: "maHS", label: "Ma HS" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "lop", label: "Khoi lop" },
        { type: "float", name: "diemTongKet", label: "Diem tong ket" }
      ],
      calcName: "tinhHocBong",
      calcLabel: "Hoc bong",
      formula: "diemTongKet >= 8.5f ? 1000000.0f : 0.0f",
      compareMethod: "getDiemTongKet()",
      searchLabel: "diem tong ket",
      mode: "max"
    },
    {
      id: "de-20",
      badge: "Đề 20",
      q1Key: "fibonacci_tong",
      cls: "VanDongVien",
      vnName: "van dong vien",
      fields: [
        { type: "String", name: "maVDV", label: "Ma VDV" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soHuyChuong", label: "So huy chuong" },
        { type: "float", name: "thuongMoiHC", label: "Thuong/HC" }
      ],
      calcName: "tinhTienThuong",
      calcLabel: "Tong tien thuong",
      formula: "soHuyChuong * thuongMoiHC",
      searchLabel: "tien thuong",
      mode: "max"
    },
    {
      id: "de-21",
      badge: "Đề 21",
      q1Key: "hoanHao_tongLe",
      cls: "CauThu",
      vnName: "cau thu",
      fields: [
        { type: "String", name: "soAo", label: "So ao" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soBanThang", label: "So ban thang" },
        { type: "float", name: "luongTuan", label: "Luong tuan" }
      ],
      calcName: "tinhThuNhapThang",
      calcLabel: "Thu nhap thang",
      formula: "luongTuan * 4 + soBanThang * 500",
      searchLabel: "thu nhap",
      mode: "max"
    },
    {
      id: "de-22",
      badge: "Đề 22",
      q1Key: "mangThuc_max",
      cls: "MonAn",
      vnName: "mon an",
      fields: [
        { type: "String", name: "maMon", label: "Ma mon" },
        { type: "String", name: "tenMon", label: "Ten mon" },
        { type: "int", name: "soSuat", label: "So suat" },
        { type: "float", name: "donGia", label: "Don gia" }
      ],
      calcName: "tinhDoanhThu",
      calcLabel: "Doanh thu",
      formula: "soSuat * donGia",
      searchLabel: "doanh thu",
      mode: "min"
    },
    {
      id: "de-23",
      badge: "Đề 23",
      q1Key: "nguyenTo_demUoc",
      cls: "DoUong",
      vnName: "do uong",
      fields: [
        { type: "String", name: "maDU", label: "Ma do uong" },
        { type: "String", name: "tenDU", label: "Ten do uong" },
        { type: "int", name: "soLy", label: "So ly" },
        { type: "float", name: "giaLy", label: "Gia/ly" }
      ],
      calcName: "tinhTien",
      calcLabel: "Thanh tien",
      formula: "soLy * giaLy",
      searchLabel: "thanh tien",
      mode: "max"
    },
    {
      id: "de-24",
      badge: "Đề 24",
      q1Key: "mangNguyen_tongChanTBC",
      cls: "DonHang",
      vnName: "don hang",
      fields: [
        { type: "String", name: "maDH", label: "Ma don hang" },
        { type: "String", name: "nguoiNhan", label: "Nguoi nhan" },
        { type: "int", name: "khoiLuongKg", label: "Khoi luong (kg)" },
        { type: "float", name: "tienHang", label: "Tien hang" }
      ],
      calcName: "tinhTongThanhToan",
      calcLabel: "Tong thanh toan",
      formula: "tienHang + khoiLuongKg * 15000",
      searchLabel: "tong thanh toan",
      mode: "max"
    },
    {
      id: "de-25",
      badge: "Đề 25",
      q1Key: "doiXung_tongChuSo",
      cls: "PhieuMuon",
      vnName: "phieu muon",
      fields: [
        { type: "String", name: "maPhieu", label: "Ma phieu" },
        { type: "String", name: "docGia", label: "Doc gia" },
        { type: "int", name: "soNgayQuaHan", label: "So ngay qua han" },
        { type: "float", name: "tienPhatNgay", label: "Tien phat/ngay" }
      ],
      calcName: "tinhTienPhat",
      calcLabel: "Tong tien phat",
      formula: "soNgayQuaHan * tienPhatNgay",
      searchLabel: "tien phat",
      mode: "max"
    },
    {
      id: "de-26",
      badge: "Đề 26",
      q1Key: "chinhPhuong_tongChan",
      cls: "DocGia",
      vnName: "doc gia",
      fields: [
        { type: "String", name: "maDG", label: "Ma doc gia" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "soSachMuon", label: "So sach muon" },
        { type: "float", name: "phiThe", label: "Phi lam the" }
      ],
      calcName: "tinhPhiNam",
      calcLabel: "Tong phi nam",
      formula: "phiThe + soSachMuon * 5000",
      searchLabel: "tong phi",
      mode: "min"
    },
    {
      id: "de-27",
      badge: "Đề 27",
      q1Key: "mangThuc_minDemDuong",
      cls: "DuAn",
      vnName: "du an",
      fields: [
        { type: "String", name: "maDA", label: "Ma du an" },
        { type: "String", name: "tenDA", label: "Ten du an" },
        { type: "int", name: "soNhanSu", label: "So nhan su" },
        { type: "float", name: "kinhPhi", label: "Kinh phi" }
      ],
      calcName: "tinhKinhPhiBinhQuan",
      calcLabel: "Kinh phi/nguoi",
      formula: "kinhPhi / soNhanSu",
      searchLabel: "kinh phi/nguoi",
      mode: "max"
    },
    {
      id: "de-28",
      badge: "Đề 28",
      q1Key: "giaiThua_tongNghichDao",
      cls: "VatTu",
      vnName: "vat tu",
      fields: [
        { type: "String", name: "maVT", label: "Ma vat tu" },
        { type: "String", name: "tenVT", label: "Ten vat tu" },
        { type: "int", name: "soLuongTon", label: "So luong ton" },
        { type: "float", name: "donGia", label: "Don gia" }
      ],
      calcName: "tinhGiaTriTon",
      calcLabel: "Gia tri ton",
      formula: "soLuongTon * donGia",
      searchLabel: "gia tri ton",
      mode: "min"
    },
    {
      id: "de-29",
      badge: "Đề 29",
      q1Key: "mangNguyen_chiaHet3Va5",
      cls: "ThietBi",
      vnName: "thiet bi",
      fields: [
        { type: "String", name: "maTB", label: "Ma thiet bi" },
        { type: "String", name: "tenTB", label: "Ten thiet bi" },
        { type: "int", name: "namSuDung", label: "So nam su dung" },
        { type: "float", name: "nguyenGia", label: "Nguyen gia" }
      ],
      calcName: "tinhKhauHao",
      calcLabel: "Khau hao/nam",
      formula: "nguyenGia / namSuDung",
      searchLabel: "khau hao",
      mode: "max"
    },
    {
      id: "de-30",
      badge: "Đề 30",
      q1Key: "fibonacci_tong",
      cls: "Oto",
      vnName: "o to",
      fields: [
        { type: "String", name: "bienSo", label: "Bien so" },
        { type: "String", name: "hangXe", label: "Hang xe" },
        { type: "int", name: "namSX", label: "Nam SX" },
        { type: "float", name: "giaNiemYet", label: "Gia niem yet" }
      ],
      calcName: "tinhGiaLanBanh",
      calcLabel: "Gia lan banh (+12% thue)",
      formula: "giaNiemYet * 1.12f",
      searchLabel: "gia lan banh",
      mode: "min"
    },
    {
      id: "de-31",
      badge: "Đề 31",
      q1Key: "hoanHao_tongLe",
      cls: "XeMay",
      vnName: "xe may",
      fields: [
        { type: "String", name: "bienSo", label: "Bien so" },
        { type: "String", name: "dongXe", label: "Dong xe" },
        { type: "int", name: "phanKhoi", label: "Phan khoi (cc)" },
        { type: "float", name: "giaXe", label: "Gia xe" }
      ],
      calcName: "tinhLePhiTruocBa",
      calcLabel: "Le phi truoc ba (2%)",
      formula: "giaXe * 0.02f",
      compareMethod: "getGiaXe()",
      searchLabel: "gia xe",
      mode: "max"
    },
    {
      id: "de-32",
      badge: "Đề 32",
      q1Key: "mangThuc_max",
      cls: "CanHo",
      vnName: "can ho",
      fields: [
        { type: "String", name: "maCan", label: "Ma can" },
        { type: "String", name: "chuHo", label: "Chu ho" },
        { type: "int", name: "dienTich", label: "Dien tich (m2)" },
        { type: "float", name: "donGiaM2", label: "Don gia/m2" }
      ],
      calcName: "tinhGiaCanHo",
      calcLabel: "Gia can ho",
      formula: "dienTich * donGiaM2",
      searchLabel: "gia can ho",
      mode: "max"
    },
    {
      id: "de-33",
      badge: "Đề 33",
      q1Key: "nguyenTo_demUoc",
      cls: "LoDat",
      vnName: "lo dat",
      fields: [
        { type: "String", name: "maLo", label: "Ma lo dat" },
        { type: "String", name: "viTri", label: "Vi tri" },
        { type: "int", name: "dienTich", label: "Dien tich (m2)" },
        { type: "float", name: "giaM2", label: "Gia/m2" }
      ],
      calcName: "tinhTongGiaTri",
      calcLabel: "Tong gia tri",
      formula: "dienTich * giaM2",
      searchLabel: "tong gia tri",
      mode: "min"
    },
    {
      id: "de-34",
      badge: "Đề 34",
      q1Key: "mangNguyen_tongChanTBC",
      cls: "HopDong",
      vnName: "hop dong",
      fields: [
        { type: "String", name: "soHD", label: "So hop dong" },
        { type: "String", name: "doiTac", label: "Doi tac" },
        { type: "int", name: "thoiHanThang", label: "Thoi han (thang)" },
        { type: "float", name: "phiThang", label: "Phi/thang" }
      ],
      calcName: "tinhGiaTriHD",
      calcLabel: "Gia tri hop dong",
      formula: "thoiHanThang * phiThang",
      searchLabel: "gia tri hop dong",
      mode: "max"
    },
    {
      id: "de-35",
      badge: "Đề 35",
      q1Key: "doiXung_tongChuSo",
      cls: "VeXemPhim",
      vnName: "ve xem phim",
      fields: [
        { type: "String", name: "maVe", label: "Ma ve" },
        { type: "String", name: "tenPhim", label: "Ten phim" },
        { type: "int", name: "soGhe", label: "So luong ghe" },
        { type: "float", name: "giaGhe", label: "Gia/ghe" }
      ],
      calcName: "tinhThanhTien",
      calcLabel: "Thanh tien",
      formula: "soGhe * giaGhe",
      searchLabel: "thanh tien",
      mode: "min"
    },
    {
      id: "de-36",
      badge: "Đề 36",
      q1Key: "chinhPhuong_tongChan",
      cls: "ChuyenXe",
      vnName: "chuyen xe",
      fields: [
        { type: "String", name: "maChuyen", label: "Ma chuyen" },
        { type: "String", name: "tuyenDuong", label: "Tuyen duong" },
        { type: "int", name: "soKhach", label: "So hanh khach" },
        { type: "float", name: "giaVe", label: "Gia ve" }
      ],
      calcName: "tinhDoanhThu",
      calcLabel: "Doanh thu",
      formula: "soKhach * giaVe",
      searchLabel: "doanh thu",
      mode: "max"
    },
    {
      id: "de-37",
      badge: "Đề 37",
      q1Key: "mangThuc_minDemDuong",
      cls: "ThuCung",
      vnName: "thu cung",
      fields: [
        { type: "String", name: "maTC", label: "Ma thu cung" },
        { type: "String", name: "tenTC", label: "Ten thu cung" },
        { type: "int", name: "tuoiThang", label: "Tuoi (thang)" },
        { type: "float", name: "giaBan", label: "Gia ban" }
      ],
      calcName: "tinhPhiChamSoc",
      calcLabel: "Phi cham soc (8%)",
      formula: "giaBan * 0.08f",
      compareMethod: "getGiaBan()",
      searchLabel: "gia ban",
      mode: "min"
    },
    {
      id: "de-38",
      badge: "Đề 38",
      q1Key: "giaiThua_tongNghichDao",
      cls: "ThiSinh",
      vnName: "thi sinh",
      fields: [
        { type: "String", name: "sbd", label: "So bao danh" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "diemUuTien", label: "Diem uu tien" },
        { type: "float", name: "tongDiemThi", label: "Tong diem 3 mon" }
      ],
      calcName: "tinhDiemXetTuyen",
      calcLabel: "Diem xet tuyen",
      formula: "tongDiemThi + diemUuTien",
      searchLabel: "diem xet tuyen",
      mode: "max"
    },
    {
      id: "de-39",
      badge: "Đề 39",
      q1Key: "mangNguyen_chiaHet3Va5",
      cls: "TaiLieu",
      vnName: "tai lieu",
      fields: [
        { type: "String", name: "maTL", label: "Ma tai lieu" },
        { type: "String", name: "tenTL", label: "Ten tai lieu" },
        { type: "int", name: "soBanIn", label: "So ban in" },
        { type: "float", name: "giaInBan", label: "Gia in/ban" }
      ],
      calcName: "tinhChiPhiIn",
      calcLabel: "Tong chi phi in",
      formula: "soBanIn * giaInBan",
      searchLabel: "chi phi in",
      mode: "max"
    },
    {
      id: "de-40",
      badge: "Đề 40",
      q1Key: "fibonacci_tong",
      cls: "KhachSan",
      vnName: "phong khach san",
      fields: [
        { type: "String", name: "soPhong", label: "So phong" },
        { type: "String", name: "tenKhach", label: "Ten khach" },
        { type: "int", name: "soDem", label: "So dem" },
        { type: "float", name: "giaDem", label: "Gia/dem" }
      ],
      calcName: "tinhTienPhong",
      calcLabel: "Tong tien phong",
      formula: "soDem * giaDem",
      searchLabel: "tien phong",
      mode: "max"
    },
    {
      id: "de-41",
      badge: "Đề 41",
      q1Key: "hoanHao_tongLe",
      cls: "TourDuLich",
      vnName: "tour du lich",
      fields: [
        { type: "String", name: "maTour", label: "Ma tour" },
        { type: "String", name: "tenTour", label: "Ten tour" },
        { type: "int", name: "soKhach", label: "So khach" },
        { type: "float", name: "giaTour", label: "Gia tour/khach" }
      ],
      calcName: "tinhTongDoanhThu",
      calcLabel: "Tong doanh thu",
      formula: "soKhach * giaTour",
      searchLabel: "doanh thu",
      mode: "max"
    },
    {
      id: "de-42",
      badge: "Đề 42",
      q1Key: "mangThuc_max",
      cls: "BaiHat",
      vnName: "bai hat",
      fields: [
        { type: "String", name: "maBH", label: "Ma bai hat" },
        { type: "String", name: "tenBH", label: "Ten bai hat" },
        { type: "int", name: "luotNghe", label: "Luot nghe" },
        { type: "float", name: "donGiaBanQuyen", label: "Tien ban quyen/luot" }
      ],
      calcName: "tinhTienBanQuyen",
      calcLabel: "Tien ban quyen",
      formula: "luotNghe * donGiaBanQuyen",
      searchLabel: "tien ban quyen",
      mode: "max"
    },
    {
      id: "de-43",
      badge: "Đề 43",
      q1Key: "nguyenTo_demUoc",
      cls: "LuanVan",
      vnName: "luan van",
      fields: [
        { type: "String", name: "maLV", label: "Ma luan van" },
        { type: "String", name: "tenDeTai", label: "Ten de tai" },
        { type: "int", name: "namBaoVe", label: "Nam bao ve" },
        { type: "float", name: "diemHD", label: "Diem huong dan" }
      ],
      calcName: "tinhDiemCuoi",
      calcLabel: "Diem quy doi",
      formula: "diemHD * 1.0f",
      searchLabel: "diem",
      mode: "max"
    },
    {
      id: "de-44",
      badge: "Đề 44",
      q1Key: "mangNguyen_tongChanTBC",
      cls: "XeTai",
      vnName: "xe tai",
      fields: [
        { type: "String", name: "bienSo", label: "Bien so" },
        { type: "String", name: "taiXe", label: "Tai xe" },
        { type: "int", name: "trongTaiTan", label: "Trong tai (tan)" },
        { type: "float", name: "cuocTan", label: "Cuoc van tai/tan" }
      ],
      calcName: "tinhCuocChuyen",
      calcLabel: "Cuoc chuyen",
      formula: "trongTaiTan * cuocTan",
      searchLabel: "cuoc chuyen",
      mode: "min"
    },
    {
      id: "de-45",
      badge: "Đề 45",
      q1Key: "doiXung_tongChuSo",
      cls: "NhanSuIT",
      vnName: "nhan su IT",
      fields: [
        { type: "String", name: "maNS", label: "Ma nhan su" },
        { type: "String", name: "hoTen", label: "Ho ten" },
        { type: "int", name: "gioOT", label: "So gio OT" },
        { type: "float", name: "luongCung", label: "Luong cung" }
      ],
      calcName: "tinhTongLuong",
      calcLabel: "Tong luong",
      formula: "luongCung + gioOT * 150000",
      searchLabel: "tong luong",
      mode: "max"
    },
    {
      id: "de-46",
      badge: "Đề 46",
      q1Key: "chinhPhuong_tongChan",
      cls: "KhoHang",
      vnName: "lo hang",
      fields: [
        { type: "String", name: "maLo", label: "Ma lo" },
        { type: "String", name: "tenHang", label: "Ten hang" },
        { type: "int", name: "soThung", label: "So thung" },
        { type: "float", name: "giaThung", label: "Gia/thung" }
      ],
      calcName: "tinhGiaTriLo",
      calcLabel: "Gia tri lo hang",
      formula: "soThung * giaThung",
      searchLabel: "gia tri lo hang",
      mode: "min"
    },
    {
      id: "de-47",
      badge: "Đề 47",
      q1Key: "mangThuc_minDemDuong",
      cls: "CuocGoi",
      vnName: "cuoc goi",
      fields: [
        { type: "String", name: "soGoi", label: "So dien thoai" },
        { type: "String", name: "loaiCuoc", label: "Loai cuoc" },
        { type: "int", name: "soPhut", label: "So phut" },
        { type: "float", name: "cuocPhut", label: "Cuoc/phut" }
      ],
      calcName: "tinhTienCuoc",
      calcLabel: "Tien cuoc",
      formula: "soPhut * cuocPhut",
      searchLabel: "tien cuoc",
      mode: "max"
    },
    {
      id: "de-48",
      badge: "Đề 48",
      q1Key: "giaiThua_tongNghichDao",
      cls: "TheTapGym",
      vnName: "hoi vien gym",
      fields: [
        { type: "String", name: "maThe", label: "Ma the" },
        { type: "String", name: "hoiVien", label: "Hoi vien" },
        { type: "int", name: "soThang", label: "So thang" },
        { type: "float", name: "phiThang", label: "Phi/thang" }
      ],
      calcName: "tinhTongPhi",
      calcLabel: "Tong phi (giam 10% neu >= 6 thang)",
      formula: "soThang * phiThang * (soThang >= 6 ? 0.9f : 1.0f)",
      searchLabel: "tong phi",
      mode: "min"
    },
    {
      id: "de-49",
      badge: "Đề 49",
      q1Key: "mangNguyen_chiaHet3Va5",
      cls: "BaoHiem",
      vnName: "hop dong bao hiem",
      fields: [
        { type: "String", name: "maBH", label: "Ma bao hiem" },
        { type: "String", name: "chuHopDong", label: "Chu hop dong" },
        { type: "int", name: "soNamDong", label: "So nam dong" },
        { type: "float", name: "phiNam", label: "Phi/nam" }
      ],
      calcName: "tinhTongDong",
      calcLabel: "Tong tien da dong",
      formula: "soNamDong * phiNam",
      searchLabel: "tong tien",
      mode: "max"
    },
    {
      id: "de-50",
      badge: "Đề 50",
      q1Key: "fibonacci_tong",
      cls: "BanDoc",
      vnName: "hoa don dien tu",
      fields: [
        { type: "String", name: "maHD", label: "Ma hoa don" },
        { type: "String", name: "khachHang", label: "Khach hang" },
        { type: "int", name: "soKhoiNuoc", label: "So khoi nuoc" },
        { type: "float", name: "donGiaNuoc", label: "Don gia/khoi" }
      ],
      calcName: "tinhTienNuoc",
      calcLabel: "Tien nuoc (+5% phi MT)",
      formula: "soKhoiNuoc * donGiaNuoc * 1.05f",
      searchLabel: "tien nuoc",
      mode: "max"
    }
  ];

  const generatedEssays = examSpecs.map((spec) => {
    const q1 = q1Templates[spec.q1Key];
    const fieldNamesOnly = spec.fields.map((f) => f.name).join(", ");
    const ctorParams = spec.fields.map((f) => `${f.type} ${f.name}`).join(", ");
    const labelsList = spec.fields.map((f) => f.label.toLowerCase()).join(", ");
    const modeText = spec.mode === "min" ? "thấp nhất" : "cao nhất";
    const vnSubject = spec.vnName;

    const prompt2Formatted =
      `Xây dựng lớp ${spec.cls} gồm các thuộc tính: ${fieldNamesOnly} và các phương thức:\n` +
      `    + Các toán tử tạo lập: public ${spec.cls}(){}; public ${spec.cls}(${ctorParams}){}\n` +
      `    + Phương thức: thiết lập từng thuộc tính, lấy giá trị từng thuộc tính; ${spec.calcName}() (${spec.calcLabel.toLowerCase()} = ${spec.formula}); nhập thông tin (bao gồm: ${labelsList}); hiển thị thông tin (bao gồm: ${labelsList}, ${spec.calcLabel.toLowerCase()}).\n` +
      `Tại chương trình chính: Cho phép người dùng nhập thông tin của 3 ${vnSubject}. Hiển thị thông tin của các ${vnSubject} đó. Tìm ${vnSubject} có ${spec.searchLabel} ${modeText} rồi thông báo ra màn hình thông tin của ${vnSubject} đó.`;

    const hint2 =
      `• Khai báo 4 thuộc tính <code>private</code>: <code>${fieldNamesOnly}</code>.<br>` +
      `• Viết đủ 2 constructor: <code>public ${spec.cls}() {}</code> và <code>public ${spec.cls}(${ctorParams})</code>.<br>` +
      `• Công thức <code>${spec.calcName}()</code>: <code>return ${spec.formula};</code><br>` +
      `• Trong <code>nhap(Scanner sc)</code>: luôn dùng <code>Integer.parseInt(sc.nextLine())</code> / <code>Float.parseFloat(sc.nextLine())</code> để không bị trôi lệnh.<br>` +
      `• Trong <code>main</code>: tạo mảng <code>${spec.cls}[] ds = new ${spec.cls}[3];</code>, nhớ <code>ds[i] = new ${spec.cls}();</code> trước khi gọi <code>ds[i].nhap(sc);</code>.`;

    return {
      id: spec.id,
      badge: spec.badge,
      q1Tag: q1.tag,
      title: `${spec.badge}: ${spec.cls}`,
      shortDesc: `Câu 1: ${q1.tag} | Câu 2: Lớp ${spec.cls} (tìm ${spec.searchLabel} ${modeText})`,
      prompt1: q1.prompt,
      prompt2: prompt2Formatted,
      hint1: q1.hint,
      hint2: hint2,
      code1Title: `Cau1.java (${spec.badge})`,
      code1: q1.code,
      code2Title: `Main.java — Lớp ${spec.cls} (${spec.badge})`,
      code2: buildClassCode(spec),
      spec: {
        q1Key: spec.q1Key,
        cls: spec.cls,
        fields: spec.fields,
        calcName: spec.calcName,
        mode: spec.mode
      }
    };
  });

  if (window.OOP_DATA && Array.isArray(window.OOP_DATA.essays)) {
    const templateItem = window.OOP_DATA.essays[0];
    templateItem.badge = "Khung chuẩn";
    templateItem.q1Tag = "Template";
    window.OOP_DATA.essays = [templateItem, ...generatedEssays];
  }
})();
