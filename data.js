window.OOP_DATA = {
  topics: [
    {
      id: "class-object",
      title: "1. Class, Object & Constructor",
      shortDesc: "Lớp, đối tượng, hàm tạo, từ khóa this và vòng đời đối tượng",
      sections: [
        {
          heading: "Khái niệm cốt lõi",
          bullets: [
            "<code>Class</code> (Lớp) là bản thiết kế (blueprint) mô tả thuộc tính (fields) và hành vi (methods).",
            "<code>Object</code> (Đối tượng) là thực thể cụ thể được tạo ra từ lớp bằng từ khóa <code>new</code> (cấp phát trên vùng nhớ <b>Heap</b>; biến tham chiếu nằm trên <b>Stack</b>).",
            "<b>Constructor (Hàm tạo)</b>: Có tên trùng với tên lớp, <b>không có kiểu trả về</b> (kể cả <code>void</code>). Nếu không viết constructor nào, Java tự sinh <i>default constructor</i> không tham số.",
            "Nếu bạn đã tự viết ít nhất 1 constructor có tham số, Java sẽ <b>không</b> tự tạo default constructor nữa.",
            "Từ khóa <code>this</code>: Tham chiếu đến đối tượng hiện tại; <code>this(...)</code> dùng để gọi constructor khác trong cùng lớp và <b>phải đặt ở dòng đầu tiên</b> của constructor."
          ]
        },
        {
          heading: "Ví dụ dự đoán Output",
          codeTitle: "TestConstructor.java",
          code: `class Student {
    String name;
    int age;

    Student() {
        this("Chưa có tên", 18);
        System.out.println("1. Constructor mặc định");
    }

    Student(String name, int age) {
        this.name = name;
        this.age = age;
        System.out.println("2. Constructor có tham số");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.name + " - " + s.age);
    }
}`,
          output: `2. Constructor có tham số
1. Constructor mặc định
Chưa có tên - 18`,
          explain: "<code>new Student()</code> gọi constructor mặc định. Dòng đầu tiên là <code>this(\"Chưa có tên\", 18)</code> nên nó nhảy sang constructor 2 tham số chạy trước, rồi mới quay lại in dòng 1."
        }
      ]
    },
    {
      id: "encapsulation",
      title: "2. Encapsulation, static & final",
      shortDesc: "Tính đóng gói, Access Modifiers, biến/hàm static và final",
      sections: [
        {
          heading: "Tính đóng gói (Encapsulation) & Access Modifiers",
          bullets: [
            "Đóng gói dữ liệu bằng cách khai báo thuộc tính <code>private</code> và cung cấp phương thức <code>public</code> (Getter/Setter) để kiểm soát truy cập và validate dữ liệu.",
            "<code>static</code>: Thuộc về <b>Lớp</b> (dùng chung cho mọi đối tượng, nạp vào vùng nhớ Method Area/Metaspace). Hàm <code>static</code> chỉ gọi trực tiếp được biến/hàm <code>static</code> khác và <b>không dùng được</b> <code>this</code> hay <code>super</code>.",
            "<code>final</code>: Biến <code>final</code> chỉ gán giá trị 1 lần (hằng số); phương thức <code>final</code> không thể bị override; lớp <code>final</code> (như <code>String</code>) không thể bị kế thừa."
          ],
          table: {
            headers: ["Modifier", "Cùng Class", "Cùng Package", "Subclass khác Package", "Mọi nơi"],
            rows: [
              ["<code>public</code>", "Có", "Có", "Có", "Có"],
              ["<code>protected</code>", "Có", "Có", "Có", "Không"],
              ["<code>default</code> (không ghi)", "Có", "Có", "Không", "Không"],
              ["<code>private</code>", "Có", "Không", "Không", "Không"]
            ]
          }
        },
        {
          heading: "Ví dụ dự đoán Output",
          codeTitle: "StaticCounter.java",
          code: `class Counter {
    static int count = 0;
    int id;

    Counter() {
        count++;
        id = count;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter c1 = new Counter();
        Counter c2 = new Counter();
        System.out.println(c1.id + " " + c2.id + " " + Counter.count);
    }
}`,
          output: "1 2 2",
          explain: "<code>count</code> là biến <code>static</code> dùng chung nên tăng liên tục qua cả 2 lần <code>new</code>. Còn <code>id</code> là biến instance riêng của mỗi đối tượng."
        }
      ]
    },
    {
      id: "inheritance",
      title: "3. Inheritance & super",
      shortDesc: "Kế thừa đơn, từ khóa super, thứ tự khởi tạo và lớp Object",
      sections: [
        {
          heading: "Nguyên tắc kế thừa trong Java",
          bullets: [
            "Java chỉ hỗ trợ <b>đơn kế thừa</b> đối với lớp (<code>class B extends A</code>). Mọi lớp đều mặc định kế thừa <code>java.lang.Object</code>.",
            "Lớp con kế thừa các thành viên <code>public</code>, <code>protected</code> (và <code>default</code> nếu cùng package). <b>Không</b> kế thừa <code>private</code> và <b>không</b> kế thừa constructor.",
            "Từ khóa <code>super</code> dùng để gọi constructor lớp cha (<code>super(...)</code> — phải ở dòng đầu tiên) hoặc truy cập thuộc tính/phương thức lớp cha khi bị che khuất.",
            "Nếu constructor lớp con không gọi <code>super(...)</code> hay <code>this(...)</code>, trình biên dịch tự chèn <code>super()</code> (gọi constructor không tham số của lớp cha). Nếu lớp cha <b>không có constructor không tham số</b> -> <b>Lỗi biên dịch!</b>"
          ]
        },
        {
          heading: "Ví dụ dự đoán Output",
          codeTitle: "InheritanceOrder.java",
          code: `class Parent {
    Parent() { System.out.print("P1 "); }
    Parent(int x) { System.out.print("P2 "); }
}

class Child extends Parent {
    Child() {
        super(10);
        System.out.print("C1 ");
    }
}

public class Main {
    public static void main(String[] args) {
        new Child();
    }
}`,
          output: "P2 C1 ",
          explain: "Constructor lớp con gọi tường minh <code>super(10)</code> nên chạy <code>Parent(int x)</code> trước, sau đó chạy phần thân của <code>Child()</code>."
        }
      ]
    },
    {
      id: "polymorphism",
      title: "4. Polymorphism (Đa hình)",
      shortDesc: "Overloading vs Overriding, Upcasting, Downcasting & instanceof",
      sections: [
        {
          heading: "Overloading vs Overriding (Câu hỏi kinh điển)",
          table: {
            headers: ["Tiêu chí", "Overloading (Nạp chồng)", "Overriding (Ghi đè)"],
            rows: [
              ["Vị trí", "Trong cùng 1 lớp (hoặc lớp con thêm bản mới)", "Giữa lớp cha và lớp con (kế thừa)"],
              ["Tên hàm", "Giống nhau", "Giống nhau"],
              ["Danh sách tham số", "<b>Bắt buộc khác</b> (số lượng hoặc kiểu)", "<b>Bắt buộc giống hệt</b>"],
              ["Kiểu trả về", "Có thể khác", "Giống hoặc Covariant (kiểu con)"],
              ["Access Modifier", "Tự do", "Không được hẹp hơn lớp cha"],
              ["Thời điểm liên kết", "Compile-time (Static Binding)", "Runtime (Dynamic Binding)"]
            ]
          },
          bullets: [
            "<b>Upcasting</b>: <code>Parent p = new Child();</code> — luôn hợp lệ. Khi gọi hàm bị override, Java chạy phiên bản của <b>đối tượng thực tế</b> (<code>Child</code>) tại Runtime.",
            "<b>Lưu ý biến & static</b>: Thuộc tính (fields) và phương thức <code>static</code> <b>không có tính đa hình</b> — chúng phụ thuộc vào <b>kiểu khai báo</b> (compile-time).",
            "<b>Downcasting</b>: <code>Child c = (Child) p;</code> — nên kiểm tra bằng <code>if (p instanceof Child)</code> trước khi ép kiểu để tránh lỗi <code>ClassCastException</code>."
          ]
        },
        {
          heading: "Ví dụ bẫy đa hình",
          codeTitle: "PolymorphismTrap.java",
          code: `class Animal {
    String name = "Animal";
    void speak() { System.out.println("Animal speaks"); }
    static void info() { System.out.println("Static Animal"); }
}

class Dog extends Animal {
    String name = "Dog";
    @Override
    void speak() { System.out.println("Woof!"); }
    static void info() { System.out.println("Static Dog"); }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a.name);
        a.speak();
        a.info();
    }
}`,
          output: `Animal
Woof!
Static Animal`,
          explain: "<code>a.name</code> lấy theo kiểu khai báo (<code>Animal</code>). <code>a.speak()</code> là method override nên chạy theo đối tượng thực tế (<code>Dog</code>). <code>a.info()</code> là static method nên bị ẩn (method hiding), gọi theo kiểu khai báo (<code>Animal</code>)."
        }
      ]
    },
    {
      id: "abstraction",
      title: "5. Abstraction & Interface",
      shortDesc: "Abstract class vs Interface, đa kế thừa qua Interface",
      sections: [
        {
          heading: "So sánh Abstract Class và Interface",
          table: {
            headers: ["Đặc điểm", "Abstract Class", "Interface"],
            rows: [
              ["Từ khóa kế thừa", "<code>extends</code> (chỉ 1 lớp)", "<code>implements</code> (nhiều interface)"],
              ["Constructor", "<b>Có</b> (dù không <code>new</code> trực tiếp được)", "<b>Không có</b>"],
              ["Thuộc tính", "Đủ loại (private, static, non-final...)", "Mặc định <code>public static final</code> (hằng số)"],
              ["Phương thức", "Abstract hoặc có thân hàm bình thường", "Mặc định <code>public abstract</code> (từ Java 8 có thêm <code>default</code>, <code>static</code>)"],
              ["Khi nào dùng?", "Quan hệ <b>IS-A</b>, chia sẻ code chung", "Định nghĩa khả năng/hợp đồng (<b>CAN-DO</b>, vd: Flyable, Comparable)"]
            ]
          },
          bullets: [
            "Lớp con kế thừa <code>abstract class</code> hoặc <code>implements interface</code> nếu không cài đặt hết các phương thức trừu tượng thì lớp con đó cũng phải khai báo là <code>abstract</code>.",
            "Không thể khởi tạo trực tiếp <code>new AbstractClass()</code> hoặc <code>new Interface()</code> (trừ khi dùng Anonymous Inner Class)."
          ]
        }
      ]
    },
    {
      id: "exception-collection",
      title: "6. Exception & Collections",
      shortDesc: "try-catch-finally, Checked/Unchecked, ArrayList, HashMap, Comparable",
      sections: [
        {
          heading: "Xử lý ngoại lệ (Exception Handling)",
          bullets: [
            "<b>Checked Exception</b> (vd: <code>IOException</code>, <code>SQLException</code>): Bắt buộc xử lý bằng <code>try-catch</code> hoặc khai báo <code>throws</code> khi biên dịch.",
            "<b>Unchecked Exception</b> (kế thừa <code>RuntimeException</code>, vd: <code>NullPointerException</code>, <code>ArithmeticException</code>, <code>ArrayIndexOutOfBoundsException</code>): Không bắt buộc bắt khi biên dịch.",
            "<code>throw</code> dùng trong thân hàm để ném ra 1 đối tượng ngoại lệ; <code>throws</code> đặt ở chữ ký hàm để khai báo hàm có thể ném ngoại lệ.",
            "Thứ tự <code>catch</code>: Lớp con đặt <b>trước</b>, lớp cha (như <code>Exception</code>) đặt <b>sau</b>. Khối <code>finally</code> luôn chạy (trừ khi gọi <code>System.exit(0)</code>)."
          ]
        },
        {
          heading: "Collections & So sánh đối tượng",
          bullets: [
            "<code>List</code> (<code>ArrayList</code>, <code>LinkedList</code>): Có thứ tự, cho phép trùng lặp.",
            "<code>Set</code> (<code>HashSet</code>, <code>TreeSet</code>): Không chứa phần tử trùng lặp (dựa vào <code>equals()</code> và <code>hashCode()</code>).",
            "<code>Map</code> (<code>HashMap</code>, <code>TreeMap</code>): Lưu cặp Key-Value, Key không trùng.",
            "<code>Comparable&lt;T&gt;</code> (cài <code>compareTo(T o)</code> trong chính lớp đó) vs <code>Comparator&lt;T&gt;</code> (cài <code>compare(T o1, T o2)</code> tách riêng, linh hoạt nhiều tiêu chí sắp xếp)."
          ]
        }
      ]
    }
  ],

  questions: [
    {
      id: 1,
      topic: "class-object",
      question: "Đặc điểm nào sau đây ĐÚNG về Constructor trong Java?",
      options: [
        "Constructor có kiểu trả về là void",
        "Constructor không có kiểu trả về và có tên trùng với tên lớp",
        "Lớp con tự động kế thừa mọi constructor của lớp cha",
        "Một lớp chỉ có thể có tối đa 2 constructor"
      ],
      answer: 1,
      explain: "Constructor phải có tên trùng tên lớp và không có kiểu trả về (kể cả void). Lớp con không kế thừa constructor của lớp cha."
    },
    {
      id: 2,
      topic: "class-object",
      question: "Khi bạn tự định nghĩa một constructor có tham số trong lớp Student mà không viết constructor không tham số, điều gì xảy ra khi gọi `new Student()`?",
      options: [
        "Chương trình chạy bình thường vì Java luôn tạo default constructor",
        "Lỗi biên dịch (Compile Error)",
        "Lỗi lúc chạy (Runtime Error)",
        "Các thuộc tính được gán null và 0"
      ],
      answer: 1,
      explain: "Java chỉ tự sinh default constructor khi lớp KHÔNG định nghĩa bất kỳ constructor nào. Khi đã có constructor có tham số, gọi `new Student()` sẽ bị lỗi biên dịch."
    },
    {
      id: 3,
      topic: "class-object",
      question: "Lệnh `this(...)` trong constructor dùng để làm gì và phải đặt ở đâu?",
      options: [
        "Gọi constructor lớp cha, đặt ở bất kỳ dòng nào",
        "Gọi constructor khác trong cùng lớp, phải đặt ở dòng đầu tiên",
        "Giải phóng bộ nhớ đối tượng hiện tại",
        "Gọi phương thức static của lớp"
      ],
      answer: 1,
      explain: "`this(...)` dùng để gọi constructor khác trong cùng một lớp (constructor chaining) và bắt buộc phải là câu lệnh đầu tiên trong constructor."
    },
    {
      id: 4,
      topic: "encapsulation",
      question: "Access modifier nào cho phép truy cập từ một lớp con (subclass) nằm ở package KHÁC?",
      options: [
        "private",
        "default (không ghi modifier)",
        "protected và public",
        "Chỉ có public"
      ],
      answer: 2,
      explain: "Cả `public` và `protected` đều cho phép lớp con ở package khác truy cập. `default` chỉ cho phép trong cùng package."
    },
    {
      id: 5,
      topic: "encapsulation",
      question: "Kết quả của đoạn code sau là gì?",
      code: `class Test {
    static int x = 10;
    public static void main(String[] args) {
        Test t1 = new Test();
        Test t2 = new Test();
        t1.x = 20;
        System.out.println(t2.x);
    }
}`,
      options: ["10", "20", "Lỗi biên dịch", "0"],
      answer: 1,
      explain: "`x` là biến `static` (biến của lớp), nên `t1.x` và `t2.x` cùng trỏ tới một ô nhớ duy nhất. Thay đổi qua `t1` thì `t2` cũng thấy giá trị `20`."
    },
    {
      id: 6,
      topic: "encapsulation",
      question: "Phát biểu nào SAI về phương thức `static`?",
      options: [
        "Có thể gọi qua tên lớp mà không cần tạo đối tượng",
        "Có thể truy cập trực tiếp biến instance (non-static)",
        "Không thể sử dụng từ khóa `this` bên trong hàm static",
        "Hàm `main` trong Java là một hàm static"
      ],
      answer: 1,
      explain: "Hàm `static` tồn tại trước khi có đối tượng nên KHÔNG thể truy cập trực tiếp biến/hàm non-static (instance) nếu không thông qua một tham chiếu đối tượng."
    },
    {
      id: 7,
      topic: "encapsulation",
      question: "Cho đoạn code: `final List<String> list = new ArrayList<>(); list.add(\"Java\");` Điều gì xảy ra?",
      options: [
        "Lỗi biên dịch vì list là final nên không thêm phần tử được",
        "Chạy bình thường, in ra [Java]",
        "Lỗi Runtime UnsupportedOperationException",
        "list bị gán lại thành null"
      ],
      answer: 1,
      explain: "`final` trên biến tham chiếu chỉ cấm gán lại biến `list` sang đối tượng khác (`list = new ArrayList<>()` bị lỗi), còn nội dung bên trong đối tượng vẫn thay đổi bình thường."
    },
    {
      id: 8,
      topic: "inheritance",
      question: "Cho lớp `A` chỉ có constructor `A(int x)`. Lớp `B extends A` không viết constructor nào. Điều gì xảy ra?",
      options: [
        "Biên dịch thành công",
        "Lỗi biên dịch vì constructor mặc định của B gọi super() nhưng A không có A()",
        "Lỗi lúc chạy InstantiationException",
        "Java tự tạo A() cho lớp A"
      ],
      answer: 1,
      explain: "Constructor mặc định của B sẽ ngầm gọi `super()`. Vì A đã có `A(int x)` nên A không có `A()`, dẫn đến lỗi biên dịch."
    },
    {
      id: 9,
      topic: "inheritance",
      question: "Lớp nào là lớp cha gốc của tất cả các lớp trong Java?",
      options: [
        "java.lang.Class",
        "java.lang.Object",
        "java.lang.System",
        "java.util.Base"
      ],
      answer: 1,
      explain: "Mọi lớp trong Java đều trực tiếp hoặc gián tiếp kế thừa từ `java.lang.Object`."
    },
    {
      id: 10,
      topic: "inheritance",
      question: "Từ khóa nào dùng để ngăn không cho một lớp bị kế thừa?",
      options: ["static", "private", "final", "abstract"],
      answer: 2,
      explain: "Một lớp khai báo `final class TenLop` (ví dụ `String`, `Integer`) không thể bị lớp khác `extends`."
    },
    {
      id: 11,
      topic: "inheritance",
      question: "Kết quả đoạn code sau là gì?",
      code: `class A {
    A() { System.out.print("A"); }
}
class B extends A {
    B() { System.out.print("B"); }
}
class C extends B {
    C() { System.out.print("C"); }
}
public class Main {
    public static void main(String[] args) {
        new C();
    }
}`,
      options: ["CBA", "ABC", "C", "Lỗi biên dịch"],
      answer: 1,
      explain: "Constructor chạy từ lớp cha cao nhất xuống lớp con: A -> B -> C, nên in ra `ABC`."
    },
    {
      id: 12,
      topic: "polymorphism",
      question: "Điều kiện nào BẮT BUỘC để nạp chồng phương thức (Method Overloading)?",
      options: [
        "Phải khác kiểu trả về",
        "Phải khác danh sách tham số (số lượng, kiểu dữ liệu hoặc thứ tự kiểu)",
        "Phải nằm ở 2 lớp cha con khác nhau",
        "Phải có từ khóa @Override"
      ],
      answer: 1,
      explain: "Overloading yêu cầu cùng tên hàm nhưng KHÁC danh sách tham số. Chỉ khác kiểu trả về sẽ bị lỗi biên dịch."
    },
    {
      id: 13,
      topic: "polymorphism",
      question: "Khi ghi đè (Override) một phương thức `protected void show()` ở lớp cha, access modifier của phương thức ở lớp con có thể là gì?",
      options: [
        "private hoặc default",
        "protected hoặc public",
        "Chỉ được là protected",
        "Chỉ được là private"
      ],
      answer: 1,
      explain: "Quy tắc Override: Không được thu hẹp phạm vi truy cập so với lớp cha. Từ `protected` có thể giữ `protected` hoặc mở rộng lên `public`."
    },
    {
      id: 14,
      topic: "polymorphism",
      question: "Kết quả của đoạn code sau là gì?",
      code: `class Cha {
    int x = 10;
    void print() { System.out.print("Cha "); }
}
class Con extends Cha {
    int x = 20;
    void print() { System.out.print("Con "); }
}
public class Main {
    public static void main(String[] args) {
        Cha obj = new Con();
        obj.print();
        System.out.print(obj.x);
    }
}`,
      options: ["Con 20", "Con 10", "Cha 10", "Cha 20"],
      answer: 1,
      explain: "Phương thức `print()` có tính đa hình (gọi theo đối tượng thực tế `Con`). Thuộc tính `x` KHÔNG có tính đa hình (lấy theo kiểu khai báo `Cha`). Kết quả: `Con 10`."
    },
    {
      id: 15,
      topic: "polymorphism",
      question: "Phương thức nào KHÔNG THỂ bị ghi đè (Override)?",
      options: [
        "Phương thức protected",
        "Phương thức abstract",
        "Phương thức final, static hoặc private",
        "Phương thức public"
      ],
      answer: 2,
      explain: "`final` cấm ghi đè, `private` không được kế thừa nên không ghi đè được, còn `static` thuộc về lớp (chỉ bị ẩn - method hiding, không phải override)."
    },
    {
      id: 16,
      topic: "polymorphism",
      question: "Toán tử `instanceof` dùng để làm gì?",
      options: [
        "Tạo một đối tượng mới",
        "Kiểm tra một đối tượng có phải là thể hiện của một lớp/interface cụ thể hay không",
        "So sánh giá trị hai chuỗi",
        "Ép kiểu tự động"
      ],
      answer: 1,
      explain: "`obj instanceof ClassName` trả về `true`/`false`, thường dùng trước khi Downcasting để tránh `ClassCastException`."
    },
    {
      id: 17,
      topic: "abstraction",
      question: "Phát biểu nào ĐÚNG về `abstract class`?",
      options: [
        "Không thể có constructor",
        "Bắt buộc mọi phương thức trong nó phải là abstract",
        "Có thể có cả phương thức abstract và phương thức thông thường, nhưng không thể dùng `new` trực tiếp",
        "Một lớp có thể extends nhiều abstract class"
      ],
      answer: 2,
      explain: "`abstract class` vẫn có constructor (để lớp con gọi `super()`), có thể chứa phương thức thường và biến thường, nhưng không thể khởi tạo trực tiếp."
    },
    {
      id: 18,
      topic: "abstraction",
      question: "Biến khai báo trong một `interface` mặc định có các từ khóa nào?",
      options: [
        "private static",
        "public static final",
        "protected final",
        "default"
      ],
      answer: 1,
      explain: "Mọi biến trong interface đều mặc định là hằng số `public static final`."
    },
    {
      id: 19,
      topic: "abstraction",
      question: "Từ Java 8 trở lên, `interface` có thể chứa loại phương thức có thân hàm (body) nào?",
      options: [
        "Chỉ phương thức private",
        "Phương thức `default` và `static`",
        "Phương thức `final`",
        "Constructor"
      ],
      answer: 1,
      explain: "Java 8 bổ sung `default` method và `static` method có phần thân trong interface để hỗ trợ mở rộng API mà không làm hỏng các lớp cũ."
    },
    {
      id: 20,
      topic: "abstraction",
      question: "Một lớp `Robot` muốn vừa kế thừa lớp `Machine` vừa thực thi 2 interface `Walkable` và `Talkable`. Cách viết nào đúng?",
      options: [
        "class Robot implements Machine extends Walkable, Talkable",
        "class Robot extends Machine implements Walkable, Talkable",
        "class Robot extends Machine, Walkable, Talkable",
        "class Robot implements Machine, Walkable, Talkable"
      ],
      answer: 1,
      explain: "Cú pháp chuẩn trong Java: `extends` đứng trước (tối đa 1 lớp), sau đó mới tới `implements` (nhiều interface cách nhau bởi dấu phẩy)."
    },
    {
      id: 21,
      topic: "exception-collection",
      question: "Ngoại lệ nào sau đây là Unchecked Exception (không bắt buộc `try-catch` lúc biên dịch)?",
      options: [
        "IOException",
        "SQLException",
        "NullPointerException",
        "FileNotFoundException"
      ],
      answer: 2,
      explain: "`NullPointerException` kế thừa `RuntimeException` nên là Unchecked Exception. Các lựa chọn còn lại đều là Checked Exception."
    },
    {
      id: 22,
      topic: "exception-collection",
      question: "Điều gì xảy ra với khối `finally` khi khối `try` có câu lệnh `return`?",
      options: [
        "Khối finally bị bỏ qua",
        "Khối finally vẫn chạy trước khi hàm thực sự trả về",
        "Lỗi biên dịch",
        "Chỉ chạy khi có ngoại lệ"
      ],
      answer: 1,
      explain: "Khối `finally` luôn được thực thi ngay cả khi có `return` trong `try` hoặc `catch` (trừ trường hợp gọi `System.exit(0)` hoặc JVM crash)."
    },
    {
      id: 23,
      topic: "exception-collection",
      question: "Trong cấu trúc nhiều khối `catch`, thứ tự đặt các lớp ngoại lệ phải như thế nào?",
      options: [
        "Lớp cha trước, lớp con sau",
        "Lớp con (cụ thể) trước, lớp cha (tổng quát) sau",
        "Thứ tự nào cũng được",
        "Theo thứ tự bảng chữ cái"
      ],
      answer: 1,
      explain: "Nếu đặt `catch (Exception e)` lên trước `catch (ArithmeticException e)`, khối sau sẽ không bao giờ tới được (unreachable) và gây lỗi biên dịch."
    },
    {
      id: 24,
      topic: "exception-collection",
      question: "Sự khác biệt giữa `==` và `.equals()` đối với hai đối tượng `String` là gì?",
      options: [
        "`==` so sánh nội dung, `.equals()` so sánh địa chỉ",
        "`==` so sánh tham chiếu (địa chỉ ô nhớ), `.equals()` so sánh nội dung chuỗi",
        "Cả hai hoàn toàn giống nhau",
        "`.equals()` chỉ dùng cho số nguyên"
      ],
      answer: 1,
      explain: "Với kiểu tham chiếu (Object/String), `==` kiểm tra 2 biến có trỏ cùng 1 vùng nhớ không; `.equals()` (đã được `String` override) kiểm tra nội dung ký tự."
    },
    {
      id: 25,
      topic: "exception-collection",
      question: "Để một lớp `Student` có thể sắp xếp tự nhiên bằng `Collections.sort(list)` mà không cần truyền thêm đối tượng so sánh, lớp đó cần cài đặt gì?",
      options: [
        "Serializable",
        "Comparable<Student> và override compareTo()",
        "Comparator<Student> và override compare()",
        "Cloneable"
      ],
      answer: 1,
      explain: "`Comparable<T>` định nghĩa thứ tự tự nhiên ngay trong lớp thông qua `compareTo(T o)`. `Comparator<T>` dùng khi muốn tách bộ so sánh riêng bên ngoài."
    },
    {
      id: 26,
      topic: "polymorphism",
      question: "Kết quả của đoạn code sau là gì?",
      code: `String s1 = new String("OOP");
String s2 = new String("OOP");
System.out.println((s1 == s2) + " " + s1.equals(s2));`,
      options: ["true true", "false true", "true false", "false false"],
      answer: 1,
      explain: "`new String(\"OOP\")` tạo 2 đối tượng khác nhau trên Heap nên `s1 == s2` là `false`, nhưng nội dung giống nhau nên `s1.equals(s2)` là `true`."
    },
    {
      id: 27,
      topic: "inheritance",
      question: "Khi override phương thức `equals(Object obj)` trong một lớp tự định nghĩa, bạn nên override thêm phương thức nào để `HashSet`/`HashMap` hoạt động đúng?",
      options: [
        "toString()",
        "hashCode()",
        "clone()",
        "finalize()"
      ],
      answer: 1,
      explain: "Hợp đồng `equals` - `hashCode`: Hai đối tượng bằng nhau theo `equals()` BẮT BUỘC phải có cùng giá trị `hashCode()`."
    },
    {
      id: 28,
      topic: "class-object",
      question: "Trong Java, cơ chế truyền tham số vào phương thức (cả kiểu nguyên thủy và đối tượng) là gì?",
      options: [
        "Pass-by-reference cho cả hai",
        "Pass-by-value (truyền tham trị) cho cả hai",
        "Pass-by-value cho nguyên thủy, Pass-by-reference cho đối tượng",
        "Tùy thuộc vào từ khóa ref"
      ],
      answer: 1,
      explain: "Java LUÔN truyền tham trị (Pass-by-value). Với đối tượng, giá trị được sao chép là địa chỉ tham chiếu, nên đổi thuộc tính bên trong được nhưng gán lại biến tham số không ảnh hưởng biến gốc."
    }
  ],

  flashcards: [
    {
      id: "fc1",
      topic: "4 Tính chất OOP",
      front: "4 tính chất cốt lõi của Lập trình Hướng đối tượng là gì?",
      back: "1. Đóng gói (Encapsulation)\n2. Kế thừa (Inheritance)\n3. Đa hình (Polymorphism)\n4. Trừu tượng (Abstraction)"
    },
    {
      id: "fc2",
      topic: "Constructor",
      front: "Khi nào Java KHÔNG tự tạo default constructor?",
      back: "Khi bạn đã tự viết ít nhất 1 constructor bất kỳ (kể cả có tham số) trong lớp đó."
    },
    {
      id: "fc3",
      topic: "this vs super",
      front: "Phân biệt `this(...)` và `super(...)`?",
      back: "`this(...)` gọi constructor khác trong CÙNG lớp.\n`super(...)` gọi constructor của lớp CHA.\nCả hai đều phải nằm ở dòng đầu tiên của constructor."
    },
    {
      id: "fc4",
      topic: "Overloading vs Overriding",
      front: "Overloading khác Overriding ở điểm cốt lõi nào?",
      back: "Overloading: Cùng tên, KHÁC tham số (Compile-time).\nOverriding: Cùng tên, GIỐNG HỆT tham số, ở lớp con (Runtime)."
    },
    {
      id: "fc5",
      topic: "static",
      front: "Tại sao trong hàm `static` không dùng được `this`?",
      back: "Vì `static` thuộc về Lớp, có thể gọi khi chưa tạo đối tượng nào, còn `this` trỏ tới đối tượng hiện tại."
    },
    {
      id: "fc6",
      topic: "final",
      front: "Từ khóa `final` tác dụng thế nào lên biến, hàm và lớp?",
      back: "• Biến final: Hằng số, không gán lại được.\n• Hàm final: Không thể override.\n• Lớp final: Không thể bị kế thừa (extends)."
    },
    {
      id: "fc7",
      topic: "Abstract vs Interface",
      front: "Abstract Class có constructor không? Interface có constructor không?",
      back: "Abstract Class: CÓ constructor (để lớp con gọi `super()`).\nInterface: KHÔNG có constructor."
    },
    {
      id: "fc8",
      topic: "Đa hình",
      front: "Thuộc tính (field) và hàm `static` có tính đa hình (Dynamic Binding) không?",
      back: "KHÔNG. Cả thuộc tính và hàm `static` đều liên kết theo kiểu khai báo lúc biên dịch (Compile-time)."
    },
    {
      id: "fc9",
      topic: "So sánh",
      front: "Khi nào `s1 == s2` với `String` trả về `true` dù nội dung giống nhau, khi nào `false`?",
      back: "Literal (`\"abc\"`) nằm chung trong String Pool nên `==` là `true`. Dùng `new String(\"abc\")` tạo object mới trên Heap nên `==` là `false`. Luôn dùng `.equals()` để so sánh chuỗi!"
    },
    {
      id: "fc10",
      topic: "Exception",
      front: "Phân biệt `throw` và `throws`?",
      back: "`throw`: Ném ra 1 ngoại lệ cụ thể trong thân hàm (`throw new Exception()`).\n`throws`: Khai báo ở chữ ký hàm rằng hàm có thể ném ngoại lệ ra ngoài."
    },
    {
      id: "fc11",
      topic: "Exception",
      front: "Checked Exception khác Unchecked Exception thế nào?",
      back: "Checked (IOException...): Bắt buộc xử lý try-catch hoặc throws lúc biên dịch.\nUnchecked (RuntimeException: NullPointer, Arithmetic...): Không bắt buộc khi biên dịch."
    },
    {
      id: "fc12",
      topic: "Collections",
      front: "Phân biệt `Comparable` và `Comparator`?",
      back: "`Comparable`: Cài trong chính lớp đối tượng (`compareTo`), 1 cách sắp xếp tự nhiên.\n`Comparator`: Tách thành lớp/lambda riêng (`compare`), tạo được nhiều tiêu chí sắp xếp."
    }
  ],

  traps: [
    {
      title: "1. Mất Default Constructor",
      tag: "Constructor",
      desc: "Viết `Student(String name)` xong nhưng ở `main` lại gọi `new Student()` -> Lỗi biên dịch! Hoặc lớp cha không có constructor rỗng mà lớp con quên gọi `super(arg)` -> Lỗi biên dịch!"
    },
    {
      title: "2. Constructor có kiểu trả về void",
      tag: "Constructor",
      desc: "`void Student() { ... }` KHÔNG phải là constructor, nó là một method bình thường trùng tên lớp. Java vẫn chạy nhưng không gọi nó khi `new Student()`."
    },
    {
      title: "3. Gọi `this()` và `super()` cùng lúc",
      tag: "Constructor",
      desc: "Cả `this(...)` và `super(...)` đều bắt buộc ở dòng đầu tiên, nên không thể gọi cả hai trong cùng một constructor."
    },
    {
      title: "4. Static Method Hiding (Không phải Override)",
      tag: "Polymorphism",
      desc: "Nếu lớp cha và lớp con cùng có `static void show()`, khi viết `Cha c = new Con(); c.show();` kết quả sẽ gọi hàm của `Cha` (theo kiểu khai báo)."
    },
    {
      title: "5. Thuộc tính (Field) không có đa hình",
      tag: "Polymorphism",
      desc: "`Cha c = new Con(); System.out.println(c.x);` luôn lấy biến `x` của `Cha`, không lấy của `Con`."
    },
    {
      title: "6. Thu hẹp Access Modifier khi Override",
      tag: "Inheritance",
      desc: "Lớp cha là `public void run()`, lớp con viết `void run()` (default) -> Lỗi biên dịch vì default hẹp hơn public."
    },
    {
      title: "7. So sánh String bằng `==`",
      tag: "String",
      desc: "`new String(\"a\") == new String(\"a\")` là `false`. Đề thi rất hay gài bẫy này. Luôn dùng `.equals()` để so sánh nội dung."
    },
    {
      title: "8. Downcasting không kiểm tra `instanceof`",
      tag: "Casting",
      desc: "`Cha p = new Cha(); Con c = (Con) p;` biên dịch ĐƯỢC nhưng lúc chạy sẽ nổ `ClassCastException`."
    },
    {
      title: "9. Khởi tạo trực tiếp Abstract Class / Interface",
      tag: "Abstraction",
      desc: "`new Shape()` bị lỗi biên dịch. Tuy nhiên `new Shape() { void draw() {} }` (Anonymous Inner Class) thì HỢP LỆ."
    },
    {
      title: "10. Thứ tự khối `catch` bị ngược",
      tag: "Exception",
      desc: "Đặt `catch (Exception e)` trước `catch (NullPointerException e)` sẽ gây lỗi biên dịch (Unreachable catch block)."
    },
    {
      title: "11. `finally` vẫn chạy dù có `return`",
      tag: "Exception",
      desc: "Nếu `try` có `return 1;` và `finally` có `return 2;`, hàm sẽ trả về `2` (finally ghi đè giá trị trả về)."
    },
    {
      title: "12. Quên `hashCode()` khi override `equals()`",
      tag: "Collections",
      desc: "Nếu chỉ override `equals()` mà quên `hashCode()`, khi đưa 2 đối tượng giống nhau vào `HashSet` hoặc làm key `HashMap`, chúng vẫn bị coi là 2 phần tử khác nhau!"
    }
  ],

  essays: [
    {
      id: "template",
      title: "★ Khung Code Chuẩn (Template)",
      shortDesc: "Chỉ rõ 100% chỗ nào GIỮ NGUYÊN và chỗ nào CẦN THAY theo đề — học thuộc 1 khung dùng cho mọi đề",
      prompt1: "Dạng 1A: Nhập số nguyên dương X, kiểm tra tính chất + tính tổng/đếm.\nDạng 1B: Nhập số nguyên dương N và mảng N phần tử, hiển thị + tìm Max/Min.",
      prompt2: "Mọi chỗ không có chú thích [THAY] là GIỮ NGUYÊN 100% cho mọi đề (XeKhach, GiaoVien, SinhVien, SanPham...).",
      code1Title: "Khung Câu 1 — GIỮ NGUYÊN vs [THAY]",
      code1: `import java.util.Scanner; // GIỮ NGUYÊN

public class Cau1 { // GIỮ NGUYÊN
    public static void main(String[] args) { // GIỮ NGUYÊN
        Scanner sc = new Scanner(System.in); // GIỮ NGUYÊN

        // === DẠNG 1A: NHẬP SỐ NGUYÊN DƯƠNG X ===
        System.out.print("Nhap so nguyen duong X: "); // GIỮ NGUYÊN
        int x = sc.nextInt(); // GIỮ NGUYÊN
        // [THAY 1]: Thuật toán kiểm tra (hoàn hảo / nguyên tố / đối xứng / chính phương)
        // [THAY 2]: Vòng lặp tính tổng hoặc đếm theo đề

        // === DẠNG 1B: NHẬP MẢNG N PHẦN TỬ ===
        System.out.print("Nhap so nguyen duong N: "); // GIỮ NGUYÊN
        int n = sc.nextInt(); // GIỮ NGUYÊN
        /* [THAY 1: Kiểu mảng] */ double[] a = new double[n]; // Dùng int[] nếu đề là số nguyên
        for (int i = 0; i < n; i++) { // GIỮ NGUYÊN
            System.out.print("a[" + i + "] = "); // GIỮ NGUYÊN
            a[i] = sc.nextDouble(); // [THAY nếu mảng int -> đổi thành sc.nextInt()]
        }
        System.out.print("Mang vua nhap: "); // GIỮ NGUYÊN
        /* [THAY 2: Kiểu kq] */ double kq = a[0]; // GIỮ NGUYÊN
        for (int i = 0; i < n; i++) { // GIỮ NGUYÊN
            System.out.print(a[i] + "  "); // GIỮ NGUYÊN
            if (a[i] > kq) kq = a[i]; // [THAY: tìm Max dùng >, tìm Min dùng <]
        }
        System.out.println("\\nKet qua: " + kq); // GIỮ NGUYÊN
    }
}`,
      code2Title: "Khung Câu 2 — GIỮ NGUYÊN vs 6 chỗ [THAY]",
      code2: `import java.util.Scanner; // GIỮ NGUYÊN

class /* [THAY 1: Tên lớp, vd: GiaoVien] */ {

    // === [THAY 2: 4 thuộc tính private đúng tên & kiểu trong đề] ===
    private String /* tt1 */;
    private String /* tt2 */;
    private int    /* tt3 */;
    private float  /* tt4 */;

    // === 2 Toán tử tạo lập ===
    public /* [THAY 1: Tên lớp] */() {} // GIỮ NGUYÊN cấu trúc

    public /* [THAY 1: Tên lớp] */(String a, String b, int c, float d) { // [THAY kiểu khớp 4 thuộc tính]
        this./* tt1 */ = a;
        this./* tt2 */ = b;
        this./* tt3 */ = c;
        this./* tt4 */ = d;
    }

    // === Getter & Setter (lặp lại y hệt cho cả 4 thuộc tính) ===
    public String getTt1() { return /* tt1 */; }
    public void setTt1(String a) { this./* tt1 */ = a; }
    // ... làm tương tự cho tt2, tt3, tt4

    // === Phương thức tính toán ===
    public float /* [THAY 3: Tên hàm, vd: tinhLuong] */() {
        return /* [THAY 4: Công thức, vd: heSoLuong * 1490000] */;
    }

    // === Nhập thông tin (GIỮ NGUYÊN parseLine để KHÔNG BỊ TRÔI LỆNH) ===
    public void nhap(Scanner sc) {
        System.out.print("Nhap ...: ");
        this./* tt1 */ = sc.nextLine();                   // String -> giữ sc.nextLine()
        System.out.print("Nhap ...: ");
        this./* tt2 */ = sc.nextLine();                   // String -> giữ sc.nextLine()
        System.out.print("Nhap ...: ");
        this./* tt3 */ = Integer.parseInt(sc.nextLine()); // int    -> giữ Integer.parseInt(...)
        System.out.print("Nhap ...: ");
        this./* tt4 */ = Float.parseFloat(sc.nextLine()); // float  -> giữ Float.parseFloat(...)
    }

    // === Hiển thị thông tin (GIỮ NGUYÊN cấu trúc) ===
    public void hienThi() {
        System.out.println(/* tt1 */ + " | " + /* tt2 */ + " | " + /* tt3 */ + " | " + /* tt4 */ + " | KQ: " + /* [THAY 3] */());
    }
}

public class Main { // GIỮ NGUYÊN khung bên dưới, chỉ thay [Tên lớp], [Hàm so sánh], [Dấu > hoặc <]
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in); // GIỮ NGUYÊN
        /* [THAY 1] */[] ds = new /* [THAY 1] */[3]; // GIỮ NGUYÊN số 3

        // 1. Nhập 3 đối tượng (GIỮ NGUYÊN)
        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap thu " + (i + 1) + " ---");
            ds[i] = new /* [THAY 1] */();
            ds[i].nhap(sc);
        }

        // 2. Hiển thị danh sách (GIỮ NGUYÊN)
        System.out.println("=== DANH SACH ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        // 3. Tìm đối tượng Max hoặc Min
        /* [THAY 1] */ kq = ds[0]; // GIỮ NGUYÊN
        for (int i = 1; i < 3; i++) { // GIỮ NGUYÊN
            // [THAY 5]: So sánh bằng hàm tính (vd: tinhLuong()) hoặc getter (vd: getGiaVe())
            // [THAY 6]: Đề hỏi CAO NHẤT dùng > | Đề hỏi THẤP NHẤT dùng <
            if (ds[i]./* [THAY 5] */ > kq./* [THAY 5] */) {
                kq = ds[i]; // GIỮ NGUYÊN
            }
        }
        System.out.println("=== KET QUA TIM KIEM ==="); // GIỮ NGUYÊN
        kq.hienThi(); // GIỮ NGUYÊN
    }
}`,
      guideHtml: `
        <div class="topic-section" style="margin-top:20px;">
          <h3>Bảng tóm tắt 6 chỗ cần thay khi vào phòng thi</h3>
          <table class="compare-table">
            <thead>
              <tr><th>Chỗ cần thay</th><th>Ví dụ Đề XeKhach</th><th>Ví dụ Đề GiaoVien</th></tr>
            </thead>
            <tbody>
              <tr><td><b>1. Tên lớp</b></td><td><code>XeKhach</code></td><td><code>GiaoVien</code></td></tr>
              <tr><td><b>2. 4 thuộc tính</b></td><td><code>String bienSo, taiXe; int soCho; float giaVe;</code></td><td><code>String hoTen, donVi; int namSinh; float heSoLuong;</code></td></tr>
              <tr><td><b>3. Tên hàm tính</b></td><td><code>tinhThue()</code></td><td><code>tinhLuong()</code></td></tr>
              <tr><td><b>4. Công thức</b></td><td><code>giaVe * 0.05f</code></td><td><code>heSoLuong * 1490000</code></td></tr>
              <tr><td><b>5. Tiêu chí so sánh</b></td><td><code>getGiaVe()</code></td><td><code>tinhLuong()</code></td></tr>
              <tr><td><b>6. Dấu &gt; hay &lt;</b></td><td><code>&lt;</code> (giá vé thấp nhất)</td><td><code>&gt;</code> (lương cao nhất)</td></tr>
            </tbody>
          </table>
          <div class="explanation-box" style="margin-top:12px;">
            <strong>2 quy tắc sống còn để không mất điểm:</strong><br>
            1. Luôn dùng <code>Integer.parseInt(sc.nextLine())</code> / <code>Float.parseFloat(sc.nextLine())</code> thay vì <code>sc.nextInt()</code> để <strong>không bị trôi lệnh</strong>.<br>
            2. Trong vòng <code>for</code> nhập mảng, luôn nhớ dòng <code>ds[i] = new TenLop();</code> trước khi gọi <code>ds[i].nhap(sc);</code> để <strong>không bị lỗi NullPointerException</strong>.
          </div>
        </div>`
    },
    {
      id: "de-goc-1",
      title: "Đề gốc 1: Số hoàn hảo & XeKhach",
      shortDesc: "Đề thi thật #1: Kiểm tra số hoàn hảo, tổng lẻ < X; Lớp XeKhach (3 xe, giá vé thấp nhất)",
      prompt1: "Câu 1: Nhập số nguyên dương X. Kiểm tra X có phải là số hoàn hảo hay không (tổng các ước thực sự bằng chính nó, vd: 6 = 1+2+3). Tính tổng các số nguyên dương lẻ nhỏ hơn X. Hiển thị kết quả.",
      prompt2: "Câu 2: Xây dựng lớp XeKhach (bienSo, taiXe, soCho, giaVe); 2 constructor; getter/setter; tính thuế = 5% giá vé; nhap(); hienThi(). Main: nhập 3 xe khách, hiển thị, tìm xe có giá vé thấp nhất.",
      code1Title: "Cau1.java (Đề gốc 1)",
      code1: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        // Kiểm tra số hoàn hảo
        int tongUoc = 0;
        for (int i = 1; i <= x / 2; i++) {
            if (x % i == 0) {
                tongUoc += i;
            }
        }
        if (x > 0 && tongUoc == x) {
            System.out.println(x + " la so hoan hao.");
        } else {
            System.out.println(x + " khong phai la so hoan hao.");
        }

        // Tính tổng các số nguyên dương lẻ nhỏ hơn X
        int tongLe = 0;
        for (int i = 1; i < x; i += 2) {
            tongLe += i;
        }
        System.out.println("Tong cac so nguyen duong le nho hon " + x + " la: " + tongLe);
    }
}`,
      code2Title: "Main.java — Lớp XeKhach (Đề gốc 1)",
      code2: `import java.util.Scanner;

class XeKhach {
    private String bienSo;
    private String taiXe;
    private int soCho;
    private float giaVe;

    public XeKhach() {}

    public XeKhach(String bienSo, String taiXe, int soCho, float giaVe) {
        this.bienSo = bienSo;
        this.taiXe = taiXe;
        this.soCho = soCho;
        this.giaVe = giaVe;
    }

    public String getBienSo() { return bienSo; }
    public void setBienSo(String bienSo) { this.bienSo = bienSo; }

    public String getTaiXe() { return taiXe; }
    public void setTaiXe(String taiXe) { this.taiXe = taiXe; }

    public int getSoCho() { return soCho; }
    public void setSoCho(int soCho) { this.soCho = soCho; }

    public float getGiaVe() { return giaVe; }
    public void setGiaVe(float giaVe) { this.giaVe = giaVe; }

    public float tinhThue() {
        return giaVe * 0.05f;
    }

    public void nhap(Scanner sc) {
        System.out.print("Nhap bien so: ");
        this.bienSo = sc.nextLine();
        System.out.print("Nhap ten tai xe: ");
        this.taiXe = sc.nextLine();
        System.out.print("Nhap so cho: ");
        this.soCho = Integer.parseInt(sc.nextLine());
        System.out.print("Nhap gia ve: ");
        this.giaVe = Float.parseFloat(sc.nextLine());
    }

    public void hienThi() {
        System.out.println("Bien so: " + bienSo + " | Tai xe: " + taiXe +
                " | So cho: " + soCho + " | Gia ve: " + giaVe + " | Thue: " + tinhThue());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        XeKhach[] ds = new XeKhach[3];

        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap xe khach thu " + (i + 1) + " ---");
            ds[i] = new XeKhach();
            ds[i].nhap(sc);
        }

        System.out.println("=== DANH SACH XE KHACH ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        XeKhach minXe = ds[0];
        for (int i = 1; i < 3; i++) {
            if (ds[i].getGiaVe() < minXe.getGiaVe()) {
                minXe = ds[i];
            }
        }
        System.out.println("=== XE CO GIA VE THAP NHAT ===");
        minXe.hienThi();
    }
}`
    },
    {
      id: "de-goc-2",
      title: "Đề gốc 2: Mảng số thập phân & GiaoVien",
      shortDesc: "Đề thi thật #2: Mảng N số thập phân, tìm Max; Lớp GiaoVien (3 GV, lương cao nhất)",
      prompt1: "Câu 1: Nhập số nguyên dương N, sau đó nhập mảng gồm N phần tử là các số thập phân. Hiển thị mảng vừa nhập. Tìm phần tử lớn nhất trong mảng và hiển thị kết quả.",
      prompt2: "Câu 2: Xây dựng lớp GiaoVien (hoTen, namSinh, donVi, heSoLuong); 2 constructor; getter/setter; tính lương = heSoLuong * 1.490.000; nhap(); hienThi(). Main: nhập 3 giáo viên, hiển thị, tìm giáo viên lương cao nhất.",
      code1Title: "Cau1.java (Đề gốc 2)",
      code1: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong N: ");
        int n = sc.nextInt();

        double[] a = new double[n];
        for (int i = 0; i < n; i++) {
            System.out.print("Nhap phan tu thu " + (i + 1) + ": ");
            a[i] = sc.nextDouble();
        }

        System.out.print("Mang vua nhap: ");
        for (int i = 0; i < n; i++) {
            System.out.print(a[i] + "  ");
        }
        System.out.println();

        double max = a[0];
        for (int i = 1; i < n; i++) {
            if (a[i] > max) {
                max = a[i];
            }
        }
        System.out.println("Phan tu lon nhat trong mang la: " + max);
    }
}`,
      code2Title: "Main.java — Lớp GiaoVien (Đề gốc 2)",
      code2: `import java.util.Scanner;

class GiaoVien {
    private String hoTen;
    private int namSinh;
    private String donVi;
    private float heSoLuong;

    public GiaoVien() {}

    public GiaoVien(String ht, int ns, String dv, float hsl) {
        this.hoTen = ht;
        this.namSinh = ns;
        this.donVi = dv;
        this.heSoLuong = hsl;
    }

    public String getHoTen() { return hoTen; }
    public void setHoTen(String hoTen) { this.hoTen = hoTen; }

    public int getNamSinh() { return namSinh; }
    public void setNamSinh(int namSinh) { this.namSinh = namSinh; }

    public String getDonVi() { return donVi; }
    public void setDonVi(String donVi) { this.donVi = donVi; }

    public float getHeSoLuong() { return heSoLuong; }
    public void setHeSoLuong(float heSoLuong) { this.heSoLuong = heSoLuong; }

    public double tinhLuong() {
        return heSoLuong * 1490000;
    }

    public void nhap(Scanner sc) {
        System.out.print("Nhap ho ten: ");
        this.hoTen = sc.nextLine();
        System.out.print("Nhap nam sinh: ");
        this.namSinh = Integer.parseInt(sc.nextLine());
        System.out.print("Nhap don vi: ");
        this.donVi = sc.nextLine();
        System.out.print("Nhap he so luong: ");
        this.heSoLuong = Float.parseFloat(sc.nextLine());
    }

    public void hienThi() {
        System.out.println("Ho ten: " + hoTen + " | Nam sinh: " + namSinh +
                " | Don vi: " + donVi + " | HSL: " + heSoLuong + " | Luong: " + tinhLuong());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        GiaoVien[] ds = new GiaoVien[3];

        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap giao vien thu " + (i + 1) + " ---");
            ds[i] = new GiaoVien();
            ds[i].nhap(sc);
        }

        System.out.println("=== DANH SACH GIAO VIEN ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        GiaoVien maxGV = ds[0];
        for (int i = 1; i < 3; i++) {
            if (ds[i].tinhLuong() > maxGV.tinhLuong()) {
                maxGV = ds[i];
            }
        }
        System.out.println("=== GIAO VIEN CO LUONG CAO NHAT ===");
        maxGV.hienThi();
    }
}`
    },
    {
      id: "de-phat-trien-3",
      title: "Đề phát triển 3: Số nguyên tố & SinhVien",
      shortDesc: "Dạng tương tự: Kiểm tra số nguyên tố, đếm ước; Lớp SinhVien (ĐTB cao nhất)",
      prompt1: "Câu 1: Nhập số nguyên dương X. Kiểm tra X có phải là số nguyên tố hay không. Đếm xem X có bao nhiêu ước số nguyên dương. Hiển thị kết quả.",
      prompt2: "Câu 2: Xây dựng lớp SinhVien (maSV, hoTen, diemToan, diemVan); 2 constructor; getter/setter; tính điểm trung bình = (diemToan + diemVan) / 2; nhap(); hienThi(). Main: nhập 3 sinh viên, hiển thị, tìm sinh viên có ĐTB cao nhất.",
      code1Title: "Cau1.java (Đề phát triển 3)",
      code1: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        int demUoc = 0;
        for (int i = 1; i <= x; i++) {
            if (x % i == 0) {
                demUoc++;
            }
        }

        if (demUoc == 2) {
            System.out.println(x + " la so nguyen to.");
        } else {
            System.out.println(x + " khong phai la so nguyen to.");
        }
        System.out.println("So uoc nguyen duong cua " + x + " la: " + demUoc);
    }
}`,
      code2Title: "Main.java — Lớp SinhVien (Đề phát triển 3)",
      code2: `import java.util.Scanner;

class SinhVien {
    private String maSV;
    private String hoTen;
    private float diemToan;
    private float diemVan;

    public SinhVien() {}

    public SinhVien(String maSV, String hoTen, float diemToan, float diemVan) {
        this.maSV = maSV;
        this.hoTen = hoTen;
        this.diemToan = diemToan;
        this.diemVan = diemVan;
    }

    public String getMaSV() { return maSV; }
    public void setMaSV(String maSV) { this.maSV = maSV; }

    public String getHoTen() { return hoTen; }
    public void setHoTen(String hoTen) { this.hoTen = hoTen; }

    public float getDiemToan() { return diemToan; }
    public void setDiemToan(float diemToan) { this.diemToan = diemToan; }

    public float getDiemVan() { return diemVan; }
    public void setDiemVan(float diemVan) { this.diemVan = diemVan; }

    public float tinhDTB() {
        return (diemToan + diemVan) / 2.0f;
    }

    public void nhap(Scanner sc) {
        System.out.print("Nhap ma SV: ");
        this.maSV = sc.nextLine();
        System.out.print("Nhap ho ten: ");
        this.hoTen = sc.nextLine();
        System.out.print("Nhap diem Toan: ");
        this.diemToan = Float.parseFloat(sc.nextLine());
        System.out.print("Nhap diem Van: ");
        this.diemVan = Float.parseFloat(sc.nextLine());
    }

    public void hienThi() {
        System.out.println("Ma SV: " + maSV + " | Ho ten: " + hoTen +
                " | Toan: " + diemToan + " | Van: " + diemVan + " | DTB: " + tinhDTB());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SinhVien[] ds = new SinhVien[3];

        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap sinh vien thu " + (i + 1) + " ---");
            ds[i] = new SinhVien();
            ds[i].nhap(sc);
        }

        System.out.println("=== DANH SACH SINH VIEN ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        SinhVien maxSV = ds[0];
        for (int i = 1; i < 3; i++) {
            if (ds[i].tinhDTB() > maxSV.tinhDTB()) {
                maxSV = ds[i];
            }
        }
        System.out.println("=== SINH VIEN CO DTB CAO NHAT ===");
        maxSV.hienThi();
    }
}`
    },
    {
      id: "de-phat-trien-4",
      title: "Đề phát triển 4: Mảng số nguyên & SanPham",
      shortDesc: "Dạng tương tự: Mảng N số nguyên (tổng chẵn, TBC); Lớp SanPham (thành tiền thấp nhất)",
      prompt1: "Câu 1: Nhập số nguyên dương N và mảng gồm N số nguyên. Hiển thị mảng vừa nhập. Tính tổng các phần tử chẵn và trung bình cộng của toàn bộ mảng.",
      prompt2: "Câu 2: Xây dựng lớp SanPham (maSP, tenSP, soLuong, donGia); 2 constructor; getter/setter; tính thành tiền = soLuong * donGia; nhap(); hienThi(). Main: nhập 3 sản phẩm, hiển thị, tìm sản phẩm có thành tiền thấp nhất.",
      code1Title: "Cau1.java (Đề phát triển 4)",
      code1: `import java.util.Scanner;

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

        int tong = 0, tongChan = 0;
        System.out.print("Mang vua nhap: ");
        for (int i = 0; i < n; i++) {
            System.out.print(a[i] + "  ");
            tong += a[i];
            if (a[i] % 2 == 0) {
                tongChan += a[i];
            }
        }
        System.out.println();
        System.out.println("Tong cac phan tu chan: " + tongChan);
        System.out.println("Trung binh cong mang: " + ((double) tong / n));
    }
}`,
      code2Title: "Main.java — Lớp SanPham (Đề phát triển 4)",
      code2: `import java.util.Scanner;

class SanPham {
    private String maSP;
    private String tenSP;
    private int soLuong;
    private float donGia;

    public SanPham() {}

    public SanPham(String maSP, String tenSP, int soLuong, float donGia) {
        this.maSP = maSP;
        this.tenSP = tenSP;
        this.soLuong = soLuong;
        this.donGia = donGia;
    }

    public String getMaSP() { return maSP; }
    public void setMaSP(String maSP) { this.maSP = maSP; }

    public String getTenSP() { return tenSP; }
    public void setTenSP(String tenSP) { this.tenSP = tenSP; }

    public int getSoLuong() { return soLuong; }
    public void setSoLuong(int soLuong) { this.soLuong = soLuong; }

    public float getDonGia() { return donGia; }
    public void setDonGia(float donGia) { this.donGia = donGia; }

    public float tinhThanhTien() {
        return soLuong * donGia;
    }

    public void nhap(Scanner sc) {
        System.out.print("Nhap ma SP: ");
        this.maSP = sc.nextLine();
        System.out.print("Nhap ten SP: ");
        this.tenSP = sc.nextLine();
        System.out.print("Nhap so luong: ");
        this.soLuong = Integer.parseInt(sc.nextLine());
        System.out.print("Nhap don gia: ");
        this.donGia = Float.parseFloat(sc.nextLine());
    }

    public void hienThi() {
        System.out.println("Ma SP: " + maSP + " | Ten SP: " + tenSP +
                " | SL: " + soLuong + " | Don gia: " + donGia + " | Thanh tien: " + tinhThanhTien());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SanPham[] ds = new SanPham[3];

        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap san pham thu " + (i + 1) + " ---");
            ds[i] = new SanPham();
            ds[i].nhap(sc);
        }

        System.out.println("=== DANH SACH SAN PHAM ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        SanPham minSP = ds[0];
        for (int i = 1; i < 3; i++) {
            if (ds[i].tinhThanhTien() < minSP.tinhThanhTien()) {
                minSP = ds[i];
            }
        }
        System.out.println("=== SAN PHAM CO THANH TIEN THAP NHAT ===");
        minSP.hienThi();
    }
}`
    },
    {
      id: "de-phat-trien-5",
      title: "Đề phát triển 5: Số đối xứng & NhanVien",
      shortDesc: "Dạng tương tự: Kiểm tra số đối xứng, tổng chữ số; Lớp NhanVien (lương thực nhận cao nhất)",
      prompt1: "Câu 1: Nhập số nguyên dương X. Kiểm tra X có phải số đối xứng (Palindrome, vd: 121, 1331) hay không. Tính tổng các chữ số của X. Hiển thị kết quả.",
      prompt2: "Câu 2: Xây dựng lớp NhanVien (maNV, hoTen, ngayCong, luongNgay); 2 constructor; getter/setter; tính lương = ngayCong * luongNgay + thưởng (nếu ngayCong >= 26 thưởng 500.000, ngược lại 0); nhap(); hienThi(). Main: nhập 3 nhân viên, hiển thị, tìm nhân viên lương cao nhất.",
      code1Title: "Cau1.java (Đề phát triển 5)",
      code1: `import java.util.Scanner;

public class Cau1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nhap so nguyen duong X: ");
        int x = sc.nextInt();

        int temp = x, dao = 0, tongChuSo = 0;
        while (temp > 0) {
            int chuSo = temp % 10;
            dao = dao * 10 + chuSo;
            tongChuSo += chuSo;
            temp /= 10;
        }

        if (x == dao) {
            System.out.println(x + " la so doi xung.");
        } else {
            System.out.println(x + " khong phai la so doi xung.");
        }
        System.out.println("Tong cac chu so cua " + x + " la: " + tongChuSo);
    }
}`,
      code2Title: "Main.java — Lớp NhanVien (Đề phát triển 5)",
      code2: `import java.util.Scanner;

class NhanVien {
    private String maNV;
    private String hoTen;
    private int ngayCong;
    private float luongNgay;

    public NhanVien() {}

    public NhanVien(String maNV, String hoTen, int ngayCong, float luongNgay) {
        this.maNV = maNV;
        this.hoTen = hoTen;
        this.ngayCong = ngayCong;
        this.luongNgay = luongNgay;
    }

    public String getMaNV() { return maNV; }
    public void setMaNV(String maNV) { this.maNV = maNV; }

    public String getHoTen() { return hoTen; }
    public void setHoTen(String hoTen) { this.hoTen = hoTen; }

    public int getNgayCong() { return ngayCong; }
    public void setNgayCong(int ngayCong) { this.ngayCong = ngayCong; }

    public float getLuongNgay() { return luongNgay; }
    public void setLuongNgay(float luongNgay) { this.luongNgay = luongNgay; }

    public float tinhLuong() {
        float thuong = (ngayCong >= 26) ? 500000 : 0;
        return ngayCong * luongNgay + thuong;
    }

    public void nhap(Scanner sc) {
        System.out.print("Nhap ma NV: ");
        this.maNV = sc.nextLine();
        System.out.print("Nhap ho ten: ");
        this.hoTen = sc.nextLine();
        System.out.print("Nhap so ngay cong: ");
        this.ngayCong = Integer.parseInt(sc.nextLine());
        System.out.print("Nhap luong ngay: ");
        this.luongNgay = Float.parseFloat(sc.nextLine());
    }

    public void hienThi() {
        System.out.println("Ma NV: " + maNV + " | Ho ten: " + hoTen +
                " | Ngay cong: " + ngayCong + " | Luong ngay: " + luongNgay + " | Thuc nhan: " + tinhLuong());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        NhanVien[] ds = new NhanVien[3];

        for (int i = 0; i < 3; i++) {
            System.out.println("--- Nhap nhan vien thu " + (i + 1) + " ---");
            ds[i] = new NhanVien();
            ds[i].nhap(sc);
        }

        System.out.println("=== DANH SACH NHAN VIEN ===");
        for (int i = 0; i < 3; i++) {
            ds[i].hienThi();
        }

        NhanVien maxNV = ds[0];
        for (int i = 1; i < 3; i++) {
            if (ds[i].tinhLuong() > maxNV.tinhLuong()) {
                maxNV = ds[i];
            }
        }
        System.out.println("=== NHAN VIEN CO LUONG CAO NHAT ===");
        maxNV.hienThi();
    }
}`
    }
  ]
};
