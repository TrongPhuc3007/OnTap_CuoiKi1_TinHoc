// Ngân hàng câu hỏi Ôn tập Cuối kì 1 - Tin học 10 & Tin học 11
// Đầy đủ 100 câu Trắc nghiệm, 10 câu Đúng/Sai (40 ý), 10 câu Tự luận

window.QUIZ_DATA = {
  grades: {
    "11": {
      id: "11",
      name: "Tin học 11",
      subtitle: "Cơ sở dữ liệu & Hệ QTCSDL",
      color: "#6366f1",
      lessons: [
        { id: "11", title: "Bài 11: Cơ sở dữ liệu" },
        { id: "12", title: "Bài 12: Hệ QTCSDL và Hệ CSDL" },
        { id: "13", title: "Bài 13: Cơ sở dữ liệu quan hệ" },
        { id: "14", title: "Bài 14: SQL - Ngôn ngữ truy vấn" },
        { id: "15", title: "Bài 15: Bảo mật & an toàn CSDL" }
      ]
    },
    "10": {
      id: "10",
      name: "Tin học 10",
      subtitle: "Mạng máy tính, An toàn mạng & Python",
      color: "#0ea5e9",
      lessons: [
        { id: "08", title: "Bài 08: Mạng máy tính & Internet" },
        { id: "09", title: "Bài 09: An toàn trên không gian mạng" },
        { id: "16", title: "Bài 16: Ngôn ngữ lập trình Python" },
        { id: "17", title: "Bài 17: Biến và lệnh gán" },
        { id: "18", title: "Bài 18: Các lệnh vào ra đơn giản" }
      ]
    }
  },

  mcq: [
    // ==================== TIN HỌC 11 - BÀI 11 ====================
    {
      id: "B-11-1", grade: "11", lesson: "11", level: "B",
      question: "Cơ sở dữ liệu (CSDL) là gì?",
      options: [
        "Một tập hợp các tệp văn bản chứa dữ liệu không liên quan đến nhau",
        "Một tập hợp các dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính",
        "Một phần mềm dùng để quản lý dữ liệu trên máy tính",
        "Một kho chứa các bảng điểm giấy được chuyển thành file ảnh"
      ],
      answer: 1,
      explanation: "CSDL là một tập hợp các dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính."
    },
    {
      id: "B-11-2", grade: "11", lesson: "11", level: "B",
      question: "Một trong những nhược điểm chính của việc lưu trữ dữ liệu thủ công hoặc rời rạc (như ví dụ bảng điểm môn học và bảng điểm lớp học lưu riêng) là gì?",
      options: [
        "Dữ liệu luôn được bảo mật tuyệt đối",
        "Dễ dàng chia sẻ cho nhiều người dùng cùng lúc",
        "Gây dư thừa dữ liệu và dẫn đến sự không nhất quán dữ liệu",
        "Không cần sử dụng máy tính để quản lý"
      ],
      answer: 2,
      explanation: "Lưu trữ rời rạc làm cùng một thông tin bị lặp lại ở nhiều nơi (dư thừa), khi sửa một nơi mà quên nơi khác sẽ gây không nhất quán."
    },
    {
      id: "B-11-3", grade: "11", lesson: "11", level: "B",
      question: "Tính \"độc lập dữ liệu\" trong CSDL được hiểu là gì trong phạm vi kiến thức phổ thông?",
      options: [
        "Dữ liệu được lưu trữ trên một máy tính không kết nối mạng",
        "Các mô đun phần mềm ứng dụng không cần phải cập nhật khi thay đổi cách thức tổ chức hoặc lưu trữ dữ liệu",
        "Mỗi người dùng có một bản sao dữ liệu riêng biệt",
        "Dữ liệu không phụ thuộc vào người nhập liệu"
      ],
      answer: 1,
      explanation: "Tính độc lập dữ liệu cho phép thay đổi cách tổ chức hoặc lưu trữ dữ liệu mà không cần phải sửa đổi các mô-đun phần mềm ứng dụng."
    },
    {
      id: "B-11-4", grade: "11", lesson: "11", level: "B",
      question: "Thuộc tính nào sau đây không phải là thuộc tính cơ bản của CSDL?",
      options: [
        "Tính cấu trúc",
        "Tính toàn vẹn",
        "Tính thủ công",
        "Tính bảo mật và an toàn"
      ],
      answer: 2,
      explanation: "Các thuộc tính cơ bản của CSDL gồm: tính cấu trúc, tính không dư thừa, tính nhất quán, tính toàn vẹn, tính độc lập, tính bảo mật và an toàn."
    },
    {
      id: "B-11-5", grade: "11", lesson: "11", level: "B",
      question: "\"Dữ liệu phải được bảo vệ an toàn, ngăn chặn được những truy xuất trái phép\". Đây là mô tả của thuộc tính nào?",
      options: [
        "Tính nhất quán",
        "Tính không dư thừa",
        "Tính bảo mật và an toàn",
        "Tính độc lập"
      ],
      answer: 2,
      explanation: "Ngăn chặn truy xuất trái phép và bảo vệ dữ liệu khỏi hư hỏng thuộc về tính bảo mật và an toàn."
    },
    {
      id: "H-11-6", grade: "11", lesson: "11", level: "H",
      question: "Tại sao cần tổ chức lưu trữ dữ liệu độc lập với phần mềm?",
      options: [
        "Để người lập trình không cần biết gì về dữ liệu",
        "Để khi thay đổi cấu trúc lưu trữ dữ liệu, ta không phải tốn thời gian và công sức sửa đổi lại phần mềm",
        "Để dữ liệu chiếm nhiều dung lượng bộ nhớ hơn",
        "Để phần mềm chạy chậm hơn nhưng an toàn hơn"
      ],
      answer: 1,
      explanation: "Tách biệt dữ liệu khỏi phần mềm giúp dễ bảo trì, nâng cấp cấu trúc lưu trữ mà không phải viết lại mã nguồn ứng dụng."
    },
    {
      id: "H-11-7", grade: "11", lesson: "11", level: "H",
      question: "Ví dụ nào sau đây minh họa cho việc vi phạm \"Tính nhất quán\" của dữ liệu?",
      options: [
        "Điểm số môn Toán của học sinh A là 9 ở bảng điểm môn nhưng lại là 8 ở bảng điểm tổng hợp",
        "Một học sinh có tên trong danh sách lớp",
        "Dữ liệu điểm được lưu dưới dạng số thực",
        "Chỉ giáo viên mới có quyền nhập điểm"
      ],
      answer: 0,
      explanation: "Cùng một sự việc (điểm Toán của HS A) nhưng ở hai nơi lại có giá trị khác nhau là vi phạm tính nhất quán."
    },
    {
      id: "H-11-8", grade: "11", lesson: "11", level: "H",
      question: "\"Điểm đánh giá học tập phải là số nguyên (hoặc thập phân) không âm và nhỏ hơn hoặc bằng 10\". Ràng buộc này thể hiện thuộc tính nào của CSDL?",
      options: [
        "Tính độc lập",
        "Tính toàn vẹn",
        "Tính bảo mật",
        "Tính không dư thừa"
      ],
      answer: 1,
      explanation: "Các ràng buộc về miền giá trị hợp lệ (từ 0 đến 10) thể hiện tính toàn vẹn dữ liệu."
    },
    {
      id: "V-11-9", grade: "11", lesson: "11", level: "V",
      question: "Trong CSDL quản lý học sinh, thông tin họ tên và ngày sinh được lưu một lần trong bảng HocSinh; điểm từng môn được lưu trong bảng Diem và liên kết với học sinh bằng MaHS. Cách tổ chức này chủ yếu giúp hạn chế vấn đề nào?",
      options: [
        "Dư thừa dữ liệu do lặp lại thông tin học sinh",
        "Thiếu tính bảo mật vì không có mật khẩu",
        "Mất tính độc lập giữa dữ liệu và phần mềm",
        "Không thể kiểm tra tính hợp lệ của điểm"
      ],
      answer: 0,
      explanation: "Lưu thông tin học sinh một lần ở bảng HocSinh và chỉ dùng MaHS để liên kết giúp tránh lặp lại họ tên, ngày sinh nhiều lần."
    },
    {
      id: "V-11-10", grade: "11", lesson: "11", level: "V",
      question: "Khi xây dựng CSDL cho thư viện trường học, việc quy định \"Mã số sách không được để trống\" và \"Ngày trả sách phải sau hoặc bằng Ngày mượn sách\" là đang áp dụng thuộc tính nào để đảm bảo chất lượng dữ liệu?",
      options: [
        "Tính toàn vẹn (ràng buộc dữ liệu)",
        "Tính bảo mật (phân quyền)",
        "Tính độc lập (tách biệt phần mềm)",
        "Tính không dư thừa (không lưu trùng)"
      ],
      answer: 0,
      explanation: "Các quy tắc kiểm tra tính hợp lệ, đúng đắn của dữ liệu là ràng buộc toàn vẹn."
    },

    // ==================== TIN HỌC 11 - BÀI 12 ====================
    {
      id: "B-12-1", grade: "11", lesson: "12", level: "B",
      question: "Hệ quản trị cơ sở dữ liệu (QTCSDL) là gì?",
      options: [
        "Phần mềm cho phép thiết kế các cơ sở dữ liệu",
        "Phần mềm dùng để quản lý các cơ sở dữ liệu",
        "Phần mềm giúp bảo mật cơ sở dữ liệu",
        "Phần mềm lưu trữ dữ liệu"
      ],
      answer: 1,
      explanation: "Hệ QTCSDL là phần mềm cung cấp các công cụ để tạo lập, cập nhật, khai thác và quản lý các cơ sở dữ liệu."
    },
    {
      id: "B-12-2", grade: "11", lesson: "12", level: "B",
      question: "Chức năng nào sau đây thuộc nhóm chức năng định nghĩa dữ liệu trong hệ QTCSDL?",
      options: [
        "Thêm, xóa, sửa các bản ghi",
        "Tạo lập hoặc thay đổi cấu trúc bảng và các trường dữ liệu",
        "Tìm kiếm, thống kê dữ liệu",
        "Kiểm soát quyền truy cập dữ liệu"
      ],
      answer: 1,
      explanation: "Định nghĩa dữ liệu là tạo lập và thay đổi cấu trúc bảng, kiểu dữ liệu, khóa và ràng buộc."
    },
    {
      id: "B-12-3", grade: "11", lesson: "12", level: "B",
      question: "Hệ CSDL tập trung là gì?",
      options: [
        "Hệ thống cơ sở dữ liệu phân tán trên nhiều máy tính",
        "CSDL được lưu trữ và quản lý trên một máy tính duy nhất",
        "Hệ thống CSDL có thể truy cập từ xa",
        "CSDL không yêu cầu phần mềm ứng dụng"
      ],
      answer: 1,
      explanation: "Trong hệ CSDL tập trung, toàn bộ dữ liệu được lưu trữ và quản lý trên một máy tính (hoặc cụm máy chủ) duy nhất."
    },
    {
      id: "B-12-4", grade: "11", lesson: "12", level: "B",
      question: "Chức năng bảo mật trong hệ QTCSDL nhằm mục đích gì?",
      options: [
        "Kiểm soát quyền truy cập dữ liệu",
        "Tạo lập các bản sao dữ liệu",
        "Thực hiện sao lưu dữ liệu tự động",
        "Kiểm soát tính toàn vẹn của dữ liệu"
      ],
      answer: 0,
      explanation: "Bảo mật giúp xác thực người dùng và kiểm soát quyền truy cập, ngăn chặn truy xuất trái phép."
    },
    {
      id: "B-12-5", grade: "11", lesson: "12", level: "B",
      question: "Hệ CSDL phân tán có đặc điểm gì?",
      options: [
        "Dữ liệu chỉ lưu trữ trên một máy tính duy nhất",
        "Dữ liệu được phân tán và lưu trữ trên nhiều máy tính khác nhau",
        "Người dùng không thể truy cập dữ liệu từ xa",
        "Các trạm dữ liệu không cần tương tác với nhau"
      ],
      answer: 1,
      explanation: "Hệ CSDL phân tán lưu trữ dữ liệu trên nhiều máy tính (trạm) khác nhau kết nối qua mạng."
    },
    {
      id: "H-12-6", grade: "11", lesson: "12", level: "H",
      question: "Một hệ CSDL phân tán có thể tiếp tục cung cấp dữ liệu khi một trạm gặp sự cố, nếu hệ thống được thiết kế như thế nào?",
      options: [
        "Có bản sao dữ liệu và cơ chế chuyển sang trạm còn hoạt động",
        "Chỉ lưu dữ liệu trên một máy tính duy nhất",
        "Không cần kết nối giữa các trạm",
        "Tắt toàn bộ các trạm còn lại khi một trạm gặp lỗi"
      ],
      answer: 0,
      explanation: "Nhờ nhân bản dữ liệu ở các trạm và định tuyến sang trạm hoạt động, hệ phân tán có tính sẵn sàng cao."
    },
    {
      id: "H-12-7", grade: "11", lesson: "12", level: "H",
      question: "Hệ CSDL phân tán có hạn chế gì so với hệ CSDL tập trung?",
      options: [
        "Dễ dàng mở rộng hệ thống",
        "Chi phí duy trì cao và thiết kế phức tạp",
        "Tính nhất quán và bảo mật dữ liệu dễ dàng đảm bảo",
        "Dữ liệu luôn được sao lưu đầy đủ"
      ],
      answer: 1,
      explanation: "Hệ phân tán đòi hỏi đồng bộ dữ liệu, bảo mật trên nhiều nút mạng nên thiết kế phức tạp và chi phí vận hành cao."
    },
    {
      id: "H-12-8", grade: "11", lesson: "12", level: "H",
      question: "Trong hệ QTCSDL, chức năng định nghĩa dữ liệu có vai trò gì?",
      options: [
        "Kiểm soát quyền truy cập dữ liệu",
        "Xây dựng và quản lý cấu trúc cơ sở dữ liệu",
        "Truy xuất dữ liệu cho người dùng cuối",
        "Tạo lập các bản sao dữ liệu"
      ],
      answer: 1,
      explanation: "Chức năng định nghĩa dữ liệu dùng để xây dựng, sửa đổi cấu trúc bảng và các ràng buộc."
    },
    {
      id: "V-12-9", grade: "11", lesson: "12", level: "V",
      question: "Một công ty có nhiều chi nhánh. Công ty muốn mỗi chi nhánh tiếp tục tra cứu dữ liệu khách hàng tại chỗ khi kết nối đến trụ sở chính bị gián đoạn, đồng thời các bản cập nhật sẽ được đồng bộ khi kết nối trở lại. Mô hình nào phù hợp hơn?",
      options: [
        "Hệ CSDL tập trung, vì toàn bộ dữ liệu chỉ đặt tại trụ sở chính",
        "Hệ CSDL phân tán, được thiết kế để các trạm lưu trữ và đồng bộ dữ liệu",
        "Hệ CSDL tập trung, vì không cần kết nối mạng",
        "Không cần hệ QTCSDL, vì mỗi chi nhánh tự quản lý tệp riêng"
      ],
      answer: 1,
      explanation: "Mỗi chi nhánh có trạm dữ liệu cục bộ để hoạt động độc lập khi mất mạng và đồng bộ lại là đặc trưng của hệ CSDL phân tán."
    },
    {
      id: "H-12-10", grade: "11", lesson: "12", level: "H",
      question: "Trong mô hình khách - chủ của hệ CSDL, trình duyệt trên máy người dùng gửi yêu cầu tra cứu đến máy chủ có hệ QTCSDL và CSDL. Mô tả nào đúng?",
      options: [
        "Trình duyệt là phần mềm khách; máy chủ xử lí yêu cầu và truy xuất CSDL",
        "Trình duyệt là hệ QTCSDL; máy chủ chỉ hiển thị kết quả",
        "CSDL thay thế hoàn toàn phần mềm khách",
        "Người dùng phải truy cập trực tiếp vào tệp dữ liệu, không cần phần mềm"
      ],
      answer: 0,
      explanation: "Trong kiến trúc Client-Server, trình duyệt/ứng dụng phía người dùng là phần mềm khách (Client), máy chủ (Server) chạy hệ QTCSDL để xử lý và trả kết quả."
    },

    // ==================== TIN HỌC 11 - BÀI 13 ====================
    {
      id: "B-13-1", grade: "11", lesson: "13", level: "B",
      question: "Trong một bảng của CSDL quan hệ, mỗi hàng dữ liệu thường biểu diễn điều gì?",
      options: [
        "Một bản ghi về một đối tượng hoặc một sự việc",
        "Tên của một cột",
        "Mối liên kết giữa hai phần mềm",
        "Toàn bộ cấu trúc của CSDL"
      ],
      answer: 0,
      explanation: "Mỗi hàng (row) là một bản ghi (record) lưu thông tin chi tiết về một đối tượng/sự việc cụ thể."
    },
    {
      id: "B-13-2", grade: "11", lesson: "13", level: "B",
      question: "Mô hình dữ liệu quan hệ là gì?",
      options: [
        "Một tập hợp các đồ thị",
        "Một tập hợp các bảng dữ liệu có liên kết với nhau",
        "Một tập hợp các văn bản",
        "Một tập hợp các phần mềm quản lý dữ liệu"
      ],
      answer: 1,
      explanation: "CSDL quan hệ tổ chức dữ liệu thành các bảng (quan hệ) có liên kết với nhau qua các trường khóa."
    },
    {
      id: "B-13-3", grade: "11", lesson: "13", level: "B",
      question: "Trong bảng HocSinh(MaHS, HoTen, NgaySinh), HoTen được gọi là gì?",
      options: [
        "Một bản ghi",
        "Một trường (thuộc tính)",
        "Một khóa ngoại",
        "Một quan hệ giữa hai bảng"
      ],
      answer: 1,
      explanation: "Mỗi cột trong bảng biểu diễn một trường (field) hay thuộc tính (attribute) của đối tượng."
    },
    {
      id: "B-13-4", grade: "11", lesson: "13", level: "B",
      question: "Khóa chính (Primary Key) dùng để làm gì trong một bảng dữ liệu?",
      options: [
        "Lưu trữ thông tin của cột",
        "Phân biệt các bản ghi khác nhau trong bảng",
        "Tính toán dữ liệu trong bảng",
        "Sắp xếp các dữ liệu theo thứ tự"
      ],
      answer: 1,
      explanation: "Khóa chính xác định duy nhất mỗi bản ghi, không trùng lặp và không được để trống."
    },
    {
      id: "B-13-5", grade: "11", lesson: "13", level: "B",
      question: "Trong cơ sở dữ liệu quan hệ, khóa ngoại (Foreign Key) dùng để:",
      options: [
        "Tạo quan hệ giữa các bảng",
        "Xóa các bản ghi trong bảng",
        "Tăng tốc độ truy vấn dữ liệu",
        "Lưu trữ hình ảnh"
      ],
      answer: 0,
      explanation: "Khóa ngoại là trường tham chiếu đến khóa chính của bảng khác để thiết lập mối liên kết giữa hai bảng."
    },
    {
      id: "H-13-6", grade: "11", lesson: "13", level: "H",
      question: "Điểm khác biệt chính giữa khóa chính (Primary Key) và khóa ngoại (Foreign Key) là gì?",
      options: [
        "Khóa chính chỉ tồn tại trong một bảng, còn khóa ngoại chỉ tồn tại trong nhiều bảng",
        "Khóa chính xác định duy nhất một bản ghi trong bảng, còn khóa ngoại được dùng để thiết lập mối quan hệ giữa các bảng",
        "Khóa chính được dùng để lưu trữ dữ liệu, còn khóa ngoại không lưu trữ dữ liệu",
        "Khóa chính là một thuộc tính cố định, còn khóa ngoại là thuộc tính động"
      ],
      answer: 1,
      explanation: "Khóa chính dùng để định danh duy nhất bản ghi trong bảng hiện tại; khóa ngoại dùng để liên kết sang khóa chính bảng khác."
    },
    {
      id: "H-13-7", grade: "11", lesson: "13", level: "H",
      question: "Nếu một bảng không được thiết kế khóa chính, hạn chế nào có thể xảy ra?",
      options: [
        "Không thể thêm bất kỳ bản ghi nào vào bảng",
        "Hệ QTCSDL không có căn cứ để bảo đảm mỗi bản ghi được định danh duy nhất",
        "Mọi dữ liệu trong bảng tự động bị xóa",
        "Bảng chắc chắn không thể có khóa ngoại"
      ],
      answer: 1,
      explanation: "Không có khóa chính thì có thể xảy ra trùng lặp bản ghi hoàn toàn giống nhau, không phân biệt được."
    },
    {
      id: "H-13-8", grade: "11", lesson: "13", level: "H",
      question: "Mối quan hệ một-nhiều (1-N) giữa hai bảng được thể hiện như thế nào?",
      options: [
        "Một dòng ở bảng A có thể liên kết với nhiều dòng ở bảng B",
        "Nhiều dòng ở bảng A liên kết với một dòng ở bảng B",
        "Một dòng ở bảng A liên kết với một dòng ở bảng B",
        "Nhiều dòng ở bảng A liên kết với nhiều dòng ở bảng B"
      ],
      answer: 0,
      explanation: "Quan hệ 1-N: một bản ghi bên bảng 1 (ví dụ LopHoc) liên kết với nhiều bản ghi bên bảng N (HocSinh)."
    },
    {
      id: "V-13-9", grade: "11", lesson: "13", level: "V",
      question: "Một công ty quản lý nhân viên và phòng ban bằng hai bảng:\n• Bảng NhanVien: MaNV, TenNV, MaPB.\n• Bảng PhongBan: MaPB, TenPB, TruongPhong.\nBiết MaPB là khóa chính của bảng PhongBan. Cách thiết lập quan hệ phù hợp là:",
      options: [
        "Dùng MaPB trong bảng NhanVien làm khóa ngoại tham chiếu đến PhongBan(MaPB)",
        "Dùng MaNV làm khóa ngoại trong cả hai bảng",
        "Dùng TenNV làm khóa chính của bảng PhongBan",
        "Dùng TenPB làm khóa ngoại trong bảng NhanVien dù bảng này không có trường TenPB"
      ],
      answer: 0,
      explanation: "Một phòng ban có nhiều nhân viên -> MaPB ở NhanVien làm khóa ngoại tham chiếu PhongBan(MaPB)."
    },
    {
      id: "V-13-10", grade: "11", lesson: "13", level: "V",
      question: "Bảng DonHang có trường MaKH là khóa ngoại tham chiếu đến KhachHang(MaKH). Trường hợp nào dưới đây vi phạm tính liên kết giữa hai bảng?",
      options: [
        "Một đơn hàng có MaKH trùng với mã của một khách hàng đã có trong bảng KhachHang",
        "Một đơn hàng có MaKH chưa tồn tại trong bảng KhachHang",
        "Một khách hàng chưa phát sinh đơn hàng",
        "Hai đơn hàng khác nhau cùng thuộc một khách hàng"
      ],
      answer: 1,
      explanation: "Ràng buộc khóa ngoại yêu cầu giá trị khóa ngoại phải tồn tại ở khóa chính của bảng được tham chiếu (không thể có đơn hàng của khách hàng 'ma')."
    },

    // ==================== TIN HỌC 11 - BÀI 14 ====================
    {
      id: "B-14-1", grade: "11", lesson: "14", level: "B",
      question: "SQL là viết tắt của cụm từ nào?",
      options: [
        "Standard Query Language",
        "Structured Query Language",
        "Sequential Query Language",
        "Simple Query Language"
      ],
      answer: 1,
      explanation: "SQL = Structured Query Language (Ngôn ngữ truy vấn có cấu trúc)."
    },
    {
      id: "B-14-2", grade: "11", lesson: "14", level: "B",
      question: "Câu lệnh nào tạo bảng Students với cột ID kiểu INTEGER làm khóa chính và cột Name kiểu VARCHAR(50)?",
      options: [
        "CREATE TABLE Students (ID INTEGER PRIMARY KEY, Name VARCHAR(50));",
        "INSERT INTO Students (ID INTEGER PRIMARY KEY, Name VARCHAR(50));",
        "UPDATE TABLE Students (ID INTEGER, Name VARCHAR(50));",
        "SELECT TABLE Students (ID INTEGER, Name VARCHAR(50));"
      ],
      answer: 0,
      explanation: "Tạo bảng mới trong SQL dùng từ khóa CREATE TABLE."
    },
    {
      id: "B-14-3", grade: "11", lesson: "14", level: "B",
      question: "Câu lệnh SQL nào dùng để lấy dữ liệu từ bảng?",
      options: ["INSERT", "SELECT", "DELETE", "DROP"],
      answer: 1,
      explanation: "SELECT dùng để truy vấn và lấy dữ liệu từ bảng."
    },
    {
      id: "B-14-4", grade: "11", lesson: "14", level: "B",
      question: "Muốn yêu cầu các giá trị của một cột là duy nhất nhưng cột đó không phải khóa chính, nên dùng ràng buộc nào?",
      options: ["NOT NULL", "UNIQUE", "FOREIGN KEY", "DEFAULT"],
      answer: 1,
      explanation: "Ràng buộc UNIQUE đảm bảo mọi giá trị trong cột là duy nhất (khác nhau)."
    },
    {
      id: "B-14-5", grade: "11", lesson: "14", level: "B",
      question: "Muốn xóa các bản ghi thỏa điều kiện khỏi bảng Students mà vẫn giữ bảng, dùng câu lệnh nào?",
      options: [
        "DROP TABLE Students;",
        "DELETE FROM Students WHERE ID = 5;",
        "REMOVE ROW Students WHERE ID = 5;",
        "CLEAR TABLE Students;"
      ],
      answer: 1,
      explanation: "DELETE FROM ... WHERE ... xóa các dòng thỏa điều kiện; còn DROP TABLE xóa luôn cả bảng."
    },
    {
      id: "H-14-6", grade: "11", lesson: "14", level: "H",
      question: "Câu lệnh ALTER TABLE thường được dùng để làm gì?",
      options: [
        "Thay đổi cấu trúc của một bảng, chẳng hạn thêm hoặc sửa cột",
        "Truy vấn và hiển thị các bản ghi thỏa điều kiện",
        "Thêm một bản ghi mới vào bảng",
        "Cập nhật giá trị trong các bản ghi"
      ],
      answer: 0,
      explanation: "ALTER TABLE thuộc nhóm DDL, dùng để thay đổi cấu trúc bảng (thêm, xóa, sửa cột/ràng buộc)."
    },
    {
      id: "H-14-7", grade: "11", lesson: "14", level: "H",
      question: "Phát biểu nào đúng về PRIMARY KEY và UNIQUE?",
      options: [
        "Một bảng có thể có nhiều khóa chính nhưng chỉ có một ràng buộc UNIQUE",
        "Một bảng có một ràng buộc khóa chính và có thể có nhiều ràng buộc UNIQUE",
        "PRIMARY KEY cho phép giá trị trùng lặp, còn UNIQUE thì không",
        "UNIQUE dùng để tạo liên kết khóa ngoại giữa hai bảng"
      ],
      answer: 1,
      explanation: "Mỗi bảng chỉ có tối đa 1 khóa chính (PRIMARY KEY), nhưng có thể có nhiều cột mang ràng buộc UNIQUE."
    },
    {
      id: "H-14-8", grade: "11", lesson: "14", level: "H",
      question: "Tại sao cần dùng khóa ngoại (FOREIGN KEY)?",
      options: [
        "Để tăng hiệu suất truy vấn",
        "Để liên kết các bảng với nhau",
        "Để xóa dữ liệu nhanh hơn",
        "Để tránh lỗi khi thêm dữ liệu"
      ],
      answer: 1,
      explanation: "FOREIGN KEY dùng để tạo liên kết giữa các bảng và đảm bảo toàn vẹn tham chiếu."
    },
    {
      id: "V-14-9", grade: "11", lesson: "14", level: "V",
      question: "Bảng Students có các cột ID, Name, Age. Câu lệnh nào thêm một bản ghi có ID = 1, Name = 'Nguyen Van A', Age = 18?",
      options: [
        "INSERT Students (ID, Name, Age) VALUES (1, 'Nguyen Van A', 18);",
        "INSERT INTO Students (ID, Name, Age) VALUES (1, 'Nguyen Van A', 18);",
        "ADD INTO Students (ID, Name, Age) VALUES (1, 'Nguyen Van A', 18);",
        "UPDATE Students SET (1, 'Nguyen Van A', 18);"
      ],
      answer: 1,
      explanation: "Cú pháp chuẩn thêm bản ghi là: INSERT INTO ten_bang (cot...) VALUES (gia_tri...);"
    },
    {
      id: "V-14-10", grade: "11", lesson: "14", level: "V",
      question: "Câu lệnh nào sau đây được dùng để sửa đổi tên của một học sinh có ID = 5 trong bảng Students thành Tran Van B?",
      options: [
        "MODIFY Students SET Name = 'Tran Van B' WHERE ID = 5;",
        "UPDATE Students SET Name = 'Tran Van B' WHERE ID = 5;",
        "ALTER Students SET Name = 'Tran Van B' WHERE ID = 5;",
        "CHANGE Students Name = 'Tran Van B' WHERE ID = 5;"
      ],
      answer: 1,
      explanation: "Cú pháp cập nhật dữ liệu trong SQL là: UPDATE ten_bang SET cot = gia_tri WHERE dieu_kien;"
    },

    // ==================== TIN HỌC 11 - BÀI 15 ====================
    {
      id: "B-15-1", grade: "11", lesson: "15", level: "B",
      question: "Mục tiêu chính của việc bảo mật cơ sở dữ liệu là gì?",
      options: [
        "Ngăn chặn truy cập trái phép vào dữ liệu",
        "Đảm bảo tính chính xác của dữ liệu",
        "Tăng tốc độ truy cập dữ liệu",
        "Giảm dung lượng lưu trữ"
      ],
      answer: 0,
      explanation: "Bảo mật CSDL nhằm ngăn chặn truy cập, đánh cắp hoặc sửa đổi trái phép dữ liệu."
    },
    {
      id: "B-15-2", grade: "11", lesson: "15", level: "B",
      question: "Biện pháp nào chủ yếu giúp giảm dung lượng lưu trữ mà không trực tiếp kiểm soát quyền truy cập dữ liệu?",
      options: [
        "Phân quyền truy cập",
        "Mã hóa dữ liệu",
        "Sao lưu dữ liệu",
        "Nén dữ liệu"
      ],
      answer: 3,
      explanation: "Nén dữ liệu giúp tiết kiệm dung lượng lưu trữ và băng thông, không phải cơ chế kiểm soát quyền truy cập."
    },
    {
      id: "B-15-3", grade: "11", lesson: "15", level: "B",
      question: "Ai có trách nhiệm phân quyền truy cập cho người dùng trong cơ sở dữ liệu?",
      options: [
        "Người dùng",
        "Người quản trị cơ sở dữ liệu",
        "Lập trình viên",
        "Tất cả mọi người"
      ],
      answer: 1,
      explanation: "Người quản trị CSDL (DBA) chịu trách nhiệm tạo tài khoản và phân quyền truy cập cho người dùng."
    },
    {
      id: "B-15-4", grade: "11", lesson: "15", level: "B",
      question: "Tại sao cần sao lưu dữ liệu định kỳ?",
      options: [
        "Để phòng tránh mất mát dữ liệu do lỗi phần cứng hoặc phần mềm",
        "Để tăng tốc độ truy cập dữ liệu",
        "Để giảm dung lượng lưu trữ",
        "Để đảm bảo tính chính xác của dữ liệu"
      ],
      answer: 0,
      explanation: "Sao lưu (backup) giúp phục hồi dữ liệu khi xảy ra hỏng hóc phần cứng, lỗi phần mềm hoặc bị tấn công."
    },
    {
      id: "B-15-5", grade: "11", lesson: "15", level: "B",
      question: "Tệp nhật ký (log file) trong hệ thống CSDL chủ yếu dùng để làm gì?",
      options: [
        "Ghi lại hoạt động truy cập hoặc thao tác để theo dõi và kiểm tra khi cần",
        "Thay thế toàn bộ dữ liệu đang lưu trong CSDL",
        "Tự động cấp mọi quyền cho người dùng",
        "Làm tăng tốc độ mạng của hệ thống"
      ],
      answer: 0,
      explanation: "Nhật ký hệ thống ghi lại ai đã làm gì vào lúc nào để phục vụ kiểm tra, truy vết sự cố và phục hồi."
    },
    {
      id: "H-15-6", grade: "11", lesson: "15", level: "H",
      question: "Tại sao cần phải phân quyền truy cập cho người dùng trong cơ sở dữ liệu?",
      options: [
        "Để ngăn chặn người dùng truy cập vào những dữ liệu không cần thiết cho công việc, đảm bảo an toàn thông tin",
        "Để đảm bảo tính chính xác của dữ liệu",
        "Để tăng tốc độ truy cập dữ liệu",
        "Để giảm dung lượng lưu trữ"
      ],
      answer: 0,
      explanation: "Phân quyền theo nguyên tắc tối thiểu giúp mỗi người chỉ truy cập đúng phần dữ liệu phục vụ công việc."
    },
    {
      id: "H-15-7", grade: "11", lesson: "15", level: "H",
      question: "Chọn phát biểu đúng về sao lưu đầy đủ và sao lưu tăng dần.",
      options: [
        "Sao lưu đầy đủ sao chép toàn bộ dữ liệu; sao lưu tăng dần sao chép dữ liệu thay đổi kể từ lần sao lưu gần nhất",
        "Sao lưu tăng dần luôn sao chép toàn bộ dữ liệu",
        "Sao lưu đầy đủ chỉ sao chép dữ liệu thay đổi",
        "Hai cách sao lưu luôn cần dung lượng như nhau"
      ],
      answer: 0,
      explanation: "Full backup chép toàn bộ; Incremental backup chỉ chép phần thay đổi từ lần backup gần nhất nên nhanh và nhẹ hơn."
    },
    {
      id: "H-15-8", grade: "11", lesson: "15", level: "H",
      question: "Vì sao mỗi nhân viên nên sử dụng tài khoản riêng khi truy cập CSDL?",
      options: [
        "Để xác định được tài khoản đã thực hiện thao tác và cấp quyền phù hợp cho từng người",
        "Để mọi người cùng có quyền quản trị",
        "Để không cần ghi nhật ký hoạt động",
        "Để tăng tốc độ kết nối Internet"
      ],
      answer: 0,
      explanation: "Tài khoản riêng giúp phân quyền chính xác và truy vết được trách nhiệm khi xem tệp nhật ký."
    },
    {
      id: "V-15-9", grade: "11", lesson: "15", level: "V",
      question: "Trong một hệ thống CSDL bệnh viện, bác sĩ cần truy cập hồ sơ bệnh án của bệnh nhân để chẩn đoán và điều trị. Y tá cần truy cập hồ sơ để theo dõi và ghi chép thông tin. Kỹ thuật viên phòng xét nghiệm chỉ cần truy cập kết quả xét nghiệm. Cách phân quyền truy cập nào sau đây là hợp lý nhất?",
      options: [
        "Cấp quyền truy cập đầy đủ cho tất cả bác sĩ, y tá và kỹ thuật viên",
        "Chỉ cấp quyền truy cập cho bác sĩ, y tá và kỹ thuật viên không được truy cập",
        "Phân quyền truy cập chi tiết cho từng vai trò: bác sĩ được xem và chỉnh sửa hồ sơ, y tá được xem và ghi chép, kỹ thuật viên chỉ được xem kết quả xét nghiệm",
        "Không phân quyền truy cập, mọi người đều có quyền truy cập như nhau"
      ],
      answer: 2,
      explanation: "Phân quyền chi tiết theo đúng vai trò nghiệp vụ vừa đảm bảo công việc vừa bảo mật thông tin bệnh nhân."
    },
    {
      id: "V-15-10", grade: "11", lesson: "15", level: "V",
      question: "Người quản trị phát hiện tài khoản moderator đã xóa nhầm một bản ghi. Cách xử lý nào phù hợp nhất với kế hoạch ứng phó sự cố?",
      options: [
        "Xóa nhật ký để không lưu lại sai sót",
        "Kiểm tra nhật ký, hạn chế quyền hoặc khóa tài khoản khi cần, rồi khôi phục dữ liệu theo quy trình đã chuẩn bị",
        "Cấp quyền quản trị cho tất cả người dùng",
        "Bỏ qua sự việc vì CSDL vẫn mở được"
      ],
      answer: 1,
      explanation: "Quy trình chuẩn: kiểm tra log để xác định nguyên nhân -> khoanh vùng/hạn chế quyền -> khôi phục từ bản sao lưu."
    },

    // ==================== TIN HỌC 10 - BÀI 08 ====================
    {
      id: "B-08-1", grade: "10", lesson: "08", level: "B",
      question: "Mạng máy tính là gì?",
      options: [
        "Tập hợp các thiết bị kết nối với nhau để trao đổi thông tin",
        "Một hệ thống phần mềm",
        "Một loại phần cứng đặc biệt",
        "Một loại máy tính chuyên dụng"
      ],
      answer: 0,
      explanation: "Mạng máy tính là tập hợp các máy tính và thiết bị được kết nối với nhau để truyền dữ liệu và chia sẻ tài nguyên."
    },
    {
      id: "B-08-2", grade: "10", lesson: "08", level: "B",
      question: "LAN là viết tắt của cụm từ nào?",
      options: [
        "Local Access Network",
        "Local Area Network",
        "Long Area Network",
        "Large Area Network"
      ],
      answer: 1,
      explanation: "LAN = Local Area Network (Mạng cục bộ)."
    },
    {
      id: "B-08-3", grade: "10", lesson: "08", level: "B",
      question: "IoT là viết tắt của cụm từ nào?",
      options: [
        "Internet of Technology",
        "Internet of Things",
        "Internet of Tools",
        "Internet of Transfers"
      ],
      answer: 1,
      explanation: "IoT = Internet of Things (Internet vạn vật)."
    },
    {
      id: "B-08-4", grade: "10", lesson: "08", level: "B",
      question: "WAN là mạng có phạm vi địa lý như thế nào?",
      options: [
        "Trong một tòa nhà",
        "Trong một khu vực nhỏ",
        "Rộng, kết nối các thành phố, quốc gia",
        "Giữa các thiết bị gần nhau"
      ],
      answer: 2,
      explanation: "WAN (Wide Area Network) là mạng diện rộng kết nối trên quy mô thành phố, quốc gia, toàn cầu."
    },
    {
      id: "B-08-5", grade: "10", lesson: "08", level: "B",
      question: "Thiết bị đầu cuối trong mạng máy tính là gì?",
      options: [
        "Máy tính cá nhân, máy in, máy chủ",
        "Router",
        "Switch",
        "Modem"
      ],
      answer: 0,
      explanation: "Thiết bị đầu cuối (end devices) là nơi gửi/nhận dữ liệu như PC, laptop, điện thoại, máy in, máy chủ. Router/Switch là thiết bị kết nối mạng."
    },
    {
      id: "H-08-6", grade: "10", lesson: "08", level: "H",
      question: "Tại sao mạng máy tính lại quan trọng trong cuộc sống hiện đại?",
      options: [
        "Giúp tăng năng suất làm việc và kết nối mọi người",
        "Làm cho các thiết bị hoạt động nhanh hơn",
        "Thay thế hoàn toàn các thiết bị cũ",
        "Giảm chi phí mua phần cứng"
      ],
      answer: 0,
      explanation: "Mạng máy tính giúp trao đổi thông tin tức thời, chia sẻ tài nguyên và nâng cao hiệu quả công việc."
    },
    {
      id: "H-08-7", grade: "10", lesson: "08", level: "H",
      question: "Điện toán đám mây mang lại lợi ích gì?",
      options: [
        "Cho phép truy cập dữ liệu mọi lúc, mọi nơi qua Internet",
        "Cần phải cài đặt phần mềm phức tạp",
        "Chỉ dùng cho máy tính để bàn",
        "Giới hạn dung lượng lưu trữ"
      ],
      answer: 0,
      explanation: "Cloud computing cho phép lưu trữ, xử lý và truy cập dịch vụ/dữ liệu linh hoạt qua Internet."
    },
    {
      id: "H-08-8", grade: "10", lesson: "08", level: "H",
      question: "Router có chức năng gì trong mạng?",
      options: [
        "Kết nối các thiết bị trong mạng LAN",
        "Kết nối các mạng LAN khác nhau và truy cập Internet",
        "Lưu trữ dữ liệu",
        "Bảo mật thông tin"
      ],
      answer: 1,
      explanation: "Router (bộ định tuyến) dùng để kết nối các mạng khác nhau (LAN với WAN/Internet) và định tuyến gói tin."
    },
    {
      id: "V-08-9", grade: "10", lesson: "08", level: "V",
      question: "Trường học muốn tổ chức học trực tuyến, nên sử dụng công nghệ nào?",
      options: [
        "Điện toán đám mây và Internet",
        "Mạng LAN nội bộ",
        "Chỉ sử dụng máy chủ vật lý",
        "Sử dụng phần mềm ngoại tuyến"
      ],
      answer: 0,
      explanation: "Học trực tuyến từ xa cần hạ tầng Internet và các nền tảng điện toán đám mây."
    },
    {
      id: "V-08-10", grade: "10", lesson: "08", level: "V",
      question: "Làm thế nào để đảm bảo an toàn khi sử dụng điện toán đám mây?",
      options: [
        "Dùng mật khẩu mạnh và xác thực hai yếu tố",
        "Chia sẻ mật khẩu với đồng nghiệp",
        "Lưu mật khẩu trên trình duyệt",
        "Sử dụng một mật khẩu cho nhiều dịch vụ"
      ],
      answer: 0,
      explanation: "Mật khẩu mạnh kết hợp xác thực 2 yếu tố (2FA) là lớp bảo vệ quan trọng cho tài khoản đám mây."
    },

    // ==================== TIN HỌC 10 - BÀI 09 ====================
    {
      id: "B-09-11", grade: "10", lesson: "09", level: "B",
      question: "An toàn trên không gian mạng là gì?",
      options: [
        "Bảo vệ người dùng khỏi các mối đe dọa trên không gian mạng",
        "Tăng cường tốc độ kết nối internet",
        "Đảm bảo người dùng sử dụng mạng xã hội thường xuyên",
        "Cải thiện trải nghiệm người dùng trên website"
      ],
      answer: 0,
      explanation: "An toàn trên không gian mạng là việc bảo vệ hệ thống, dữ liệu và người dùng khỏi các rủi ro, tấn công mạng."
    },
    {
      id: "B-09-12", grade: "10", lesson: "09", level: "B",
      question: "Phần mềm diệt virus có tác dụng gì trong việc bảo vệ an toàn trên không gian mạng?",
      options: [
        "Tăng tốc độ máy tính",
        "Ngăn ngừa và xóa bỏ virus, phần mềm độc hại",
        "Chặn quảng cáo trên các trang web",
        "Hỗ trợ người dùng mua phần mềm bản quyền"
      ],
      answer: 1,
      explanation: "Phần mềm diệt virus giúp phát hiện, ngăn chặn và loại bỏ virus cùng các mã độc khác."
    },
    {
      id: "B-09-13", grade: "10", lesson: "09", level: "B",
      question: "Phương pháp nào là cơ bản nhất để bảo vệ thông tin cá nhân trên không gian mạng?",
      options: [
        "Chia sẻ mật khẩu với bạn bè",
        "Sử dụng mật khẩu mạnh và bảo mật thông tin cá nhân",
        "Mở mọi email không rõ nguồn gốc",
        "Truy cập vào tất cả các trang web mà không kiểm tra độ an toàn"
      ],
      answer: 1,
      explanation: "Dùng mật khẩu mạnh và giữ kín thông tin cá nhân là nguyên tắc bảo mật cơ bản nhất."
    },
    {
      id: "B-09-14", grade: "10", lesson: "09", level: "B",
      question: "Phishing là gì?",
      options: [
        "Một hình thức cướp thông tin cá nhân qua các email hoặc trang web giả mạo",
        "Một loại virus làm hỏng hệ thống",
        "Phần mềm chống virus",
        "Một cách để tăng tốc độ internet"
      ],
      answer: 0,
      explanation: "Phishing (tấn công giả mạo) là thủ đoạn lừa người dùng nhập mật khẩu/thông tin nhạy cảm vào trang giả mạo."
    },
    {
      id: "B-09-15", grade: "10", lesson: "09", level: "B",
      question: "Để bảo vệ dữ liệu cá nhân, chúng ta cần làm gì khi sử dụng mạng xã hội?",
      options: [
        "Chia sẻ mọi thông tin cá nhân để được kết bạn",
        "Chỉ chia sẻ thông tin cần thiết và kiểm soát cài đặt bảo mật",
        "Mở tất cả các đường link không rõ nguồn gốc",
        "Truy cập mạng xã hội từ các thiết bị không an toàn"
      ],
      answer: 1,
      explanation: "Hạn chế công khai thông tin nhạy cảm và thiết lập quyền riêng tư chặt chẽ trên mạng xã hội."
    },
    {
      id: "H-09-16", grade: "10", lesson: "09", level: "H",
      question: "Vì sao việc sử dụng mật khẩu mạnh lại quan trọng đối với an toàn trên không gian mạng?",
      options: [
        "Mật khẩu mạnh giúp ngăn ngừa các cuộc tấn công từ hacker",
        "Mật khẩu mạnh giúp cải thiện tốc độ kết nối",
        "Mật khẩu mạnh giúp bảo vệ dữ liệu khỏi các ứng dụng không cần thiết",
        "Mật khẩu mạnh giúp giảm thiểu chi phí sử dụng internet"
      ],
      answer: 0,
      explanation: "Mật khẩu dài, phức tạp khiến kẻ tấn công khó dò tìm hoặc bẻ khóa."
    },
    {
      id: "H-09-17", grade: "10", lesson: "09", level: "H",
      question: "Nếu bạn nhận được email yêu cầu cung cấp thông tin cá nhân như mật khẩu hoặc số thẻ tín dụng, bạn nên làm gì?",
      options: [
        "Trả lời ngay vì đó là yêu cầu hợp lệ",
        "Kiểm tra kỹ nguồn gốc của email và không cung cấp thông tin cá nhân",
        "Mở liên kết trong email để kiểm tra thông tin",
        "Cung cấp thông tin nếu bạn cảm thấy email này là từ một nguồn tin cậy"
      ],
      answer: 1,
      explanation: "Các tổ chức uy tín không bao giờ yêu cầu gửi mật khẩu qua email; cần kiểm tra kỹ và không cung cấp thông tin."
    },
    {
      id: "H-09-18", grade: "10", lesson: "09", level: "H",
      question: "Tại sao việc cập nhật phần mềm thường xuyên lại quan trọng đối với an toàn trên không gian mạng?",
      options: [
        "Để có thể sử dụng phần mềm mới nhất với tính năng vượt trội",
        "Để loại bỏ các lỗi phần mềm không quan trọng",
        "Để sửa các lỗ hổng bảo mật, giúp hệ thống an toàn hơn",
        "Để giảm chi phí sử dụng phần mềm"
      ],
      answer: 2,
      explanation: "Bản cập nhật thường kèm theo các bản vá lỗ hổng bảo mật giúp ngăn chặn tin tặc khai thác."
    },
    {
      id: "V-09-19", grade: "10", lesson: "09", level: "V",
      question: "Khi bạn nhận thấy có sự cố về an toàn thông tin trong công ty mình, bạn sẽ làm gì đầu tiên?",
      options: [
        "Chia sẻ sự cố với đồng nghiệp ngay lập tức",
        "Báo ngay cho bộ phận IT và không tự ý xóa hay tắt máy",
        "Tiếp tục làm việc như bình thường và không báo cáo",
        "Xóa tất cả các dữ liệu trong máy tính để bảo vệ thông tin"
      ],
      answer: 1,
      explanation: "Báo ngay cho bộ phận IT chuyên trách và giữ nguyên hiện trạng để kịp thời xử lý, điều tra sự cố."
    },
    {
      id: "V-09-20", grade: "10", lesson: "09", level: "V",
      question: "Trong trường hợp bạn nghi ngờ một trang web là giả mạo, bạn nên làm gì?",
      options: [
        "Tiếp tục nhập thông tin và hoàn tất giao dịch",
        "Kiểm tra URL, xác minh tính hợp pháp của trang web và thoát ngay lập tức",
        "Chia sẻ trang web đó với bạn bè để tìm hiểu thêm",
        "Lưu lại trang web và quay lại sau khi tìm hiểu thêm"
      ],
      answer: 1,
      explanation: "Kiểm tra tên miền/URL chính thức và thoát ngay khỏi trang nghi ngờ giả mạo, tuyệt đối không nhập thông tin."
    },

    // ==================== TIN HỌC 10 - BÀI 16 ====================
    {
      id: "B-16-21", grade: "10", lesson: "16", level: "B",
      question: "Trong Python, lệnh print() có chức năng gì?",
      options: [
        "Đọc dữ liệu từ màn hình",
        "Tính toán các phép toán",
        "In dữ liệu ra màn hình",
        "Tạo biến mới"
      ],
      answer: 2,
      explanation: "Hàm print() dùng để xuất (in) giá trị hoặc thông báo ra màn hình."
    },
    {
      id: "B-16-22", grade: "10", lesson: "16", level: "B",
      question: "Khi thực hiện phép toán 5/2 trong Python, kết quả sẽ là gì?",
      options: ["2", "2.5", "3", "5"],
      answer: 1,
      explanation: "Trong Python 3, phép chia / luôn trả về kết quả số thực (float): 5 / 2 = 2.5."
    },
    {
      id: "B-16-23", grade: "10", lesson: "16", level: "B",
      question: "Chế độ nào trong môi trường lập trình Python dùng để nhập và thực hiện các câu lệnh nhanh chóng?",
      options: [
        "Chế độ soạn thảo",
        "Chế độ gõ lệnh trực tiếp",
        "Chế độ biên dịch",
        "Chế độ lưu trữ"
      ],
      answer: 1,
      explanation: "Chế độ gõ lệnh trực tiếp (Interactive mode) thực thi từng lệnh ngay sau khi nhấn Enter."
    },
    {
      id: "B-16-24", grade: "10", lesson: "16", level: "B",
      question: "Chế độ soạn thảo trong Python được sử dụng để làm gì?",
      options: [
        "Viết và lưu trữ các chương trình hoàn chỉnh",
        "Thực hiện các lệnh nhanh chóng mà không cần lưu trữ",
        "Cung cấp tính năng gỡ lỗi cho chương trình",
        "Cung cấp giao diện đồ họa cho lập trình viên"
      ],
      answer: 0,
      explanation: "Chế độ soạn thảo (Script mode) cho phép viết nhiều dòng lệnh, lưu thành tệp .py và chạy lại nhiều lần."
    },
    {
      id: "B-16-25", grade: "10", lesson: "16", level: "B",
      question: "Trong Python, xâu kí tự có thể được viết giữa các dấu nháy kép (\") hoặc dấu nháy đơn ('). Tuy nhiên, điều nào sau đây là đúng khi sử dụng ba dấu nháy kép (\"\"\") để viết xâu kí tự?",
      options: [
        "Chỉ được dùng trong các phép toán",
        "Có thể viết xâu kí tự xuống dòng",
        "Chỉ dành cho xâu kí tự đơn",
        "Không thể dùng để in xâu kí tự"
      ],
      answer: 1,
      explanation: "Cặp ba dấu nháy (\"\"\" ... \"\"\") cho phép viết xâu kí tự nhiều dòng."
    },
    {
      id: "H-16-26", grade: "10", lesson: "16", level: "H",
      question: "Câu nào dưới đây đúng khi nói về dòng chú thích trong Python?",
      options: [
        "Chương trình không thực thi được vì có dòng chú thích.",
        "Dòng chú thích sẽ được Python bỏ qua, chương trình vẫn thực thi như bình thường.",
        "Chương trình sẽ dừng lại ngay khi gặp dòng chú thích.",
        "Chú thích sẽ gây ra lỗi cú pháp."
      ],
      answer: 1,
      explanation: "Chú thích (bắt đầu bằng dấu #) chỉ để người đọc hiểu code, trình thông dịch Python sẽ bỏ qua."
    },
    {
      id: "H-16-27", grade: "10", lesson: "16", level: "H",
      question: "Đoạn mã dưới đây cho ra kết quả nào?",
      code: 'print("This is line one\\nThis is line two")',
      options: [
        "This is line oneThis is line two",
        "This is line one\\nThis is line two",
        "This is line one",
        "This is line one\nThis is line two"
      ],
      answer: 3,
      explanation: "Ký tự \\n trong xâu là ký tự xuống dòng, nên màn hình sẽ in ra hai dòng riêng biệt."
    },
    {
      id: "H-16-28", grade: "10", lesson: "16", level: "H",
      question: "Nếu bạn gặp thông báo lỗi SyntaxError khi chạy một chương trình Python, điều này có thể xảy ra vì lý do nào sau đây?",
      options: [
        "Python không thể tìm thấy tệp mã nguồn.",
        "Có lỗi trong cú pháp mã nguồn, chẳng hạn như thiếu dấu ngoặc hoặc dấu hai chấm.",
        "Máy ảo Python không thể thực thi mã.",
        "Python không hỗ trợ các ký tự Unicode trong mã nguồn."
      ],
      answer: 1,
      explanation: "SyntaxError là lỗi cú pháp (viết sai quy tắc ngôn ngữ như thiếu ngoặc, thiếu dấu nháy, sai thụt lề...)."
    },
    {
      id: "V-16-29", grade: "10", lesson: "16", level: "V",
      question: "Bạn muốn viết một chương trình Python để tính tổng của ba số: 5, 10 và 15. Bạn sẽ viết chương trình như thế nào?",
      options: [
        "print('5 + 10 + 15')",
        "x = 5 + 10 + 15; print(x)",
        "5 + 10 + 15",
        "x = 5 + 10 + 15"
      ],
      answer: 1,
      explanation: "Cần tính tổng gán vào biến x rồi dùng print(x) để in kết quả ra màn hình."
    },
    {
      id: "V-16-30", grade: "10", lesson: "16", level: "V",
      question: "Lệnh print(\"Giá trị 5 + 7 =\", 5 + 7) sẽ in ra kết quả gì?",
      options: [
        "Giá trị 5 + 7 = 12",
        "Giá trị 5 + 7 = 5 + 7",
        "5 + 7 = 12",
        "Giá trị 5 + 7 = , 5 + 7"
      ],
      answer: 0,
      explanation: "Tham số 1 là xâu \"Giá trị 5 + 7 =\", tham số 2 là biểu thức 5 + 7 = 12, in cách nhau bởi một dấu cách."
    },

    // ==================== TIN HỌC 10 - BÀI 17 ====================
    {
      id: "B-17-31", grade: "10", lesson: "17", level: "B",
      question: "Trong lập trình, biến là gì?",
      options: [
        "Một giá trị không thay đổi.",
        "Một vùng nhớ dùng để lưu trữ dữ liệu.",
        "Một lệnh thực thi chương trình.",
        "Một kiểu dữ liệu."
      ],
      answer: 1,
      explanation: "Biến là tên của một vùng nhớ dùng để lưu trữ dữ liệu và có thể thay đổi giá trị khi chạy."
    },
    {
      id: "B-17-32", grade: "10", lesson: "17", level: "B",
      question: "Câu lệnh nào được sử dụng để gán giá trị cho một biến?",
      options: ["if", "while", "=", "print"],
      answer: 2,
      explanation: "Dấu = là toán tử gán giá trị trong Python."
    },
    {
      id: "B-17-33", grade: "10", lesson: "17", level: "B",
      question: "Trong Python, kiểu dữ liệu nào dùng để lưu trữ số nguyên?",
      options: ["float", "int", "str", "bool"],
      answer: 1,
      explanation: "int (integer) là kiểu số nguyên; float là số thực; str là xâu kí tự; bool là logic."
    },
    {
      id: "B-17-34", grade: "10", lesson: "17", level: "B",
      question: "Phép toán nào dưới đây thuộc kiểu toán tử số học?",
      options: [">", "==", "+", "and"],
      answer: 2,
      explanation: "+ là toán tử số học (cộng); >, == là toán tử so sánh; and là toán tử logic."
    },
    {
      id: "B-17-35", grade: "10", lesson: "17", level: "B",
      question: "Trong Python, từ khóa nào dùng để khai báo biến?",
      options: ["var", "define", "Không cần từ khóa", "let"],
      answer: 2,
      explanation: "Python không cần từ khóa khai báo biến, biến được tạo tự động khi gán giá trị lần đầu."
    },
    {
      id: "H-17-36", grade: "10", lesson: "17", level: "H",
      question: "Tại sao cần sử dụng biến trong lập trình?",
      options: [
        "Để lưu trữ dữ liệu tạm thời trong bộ nhớ.",
        "Để làm cho chương trình chạy chậm hơn.",
        "Để thay đổi cú pháp của ngôn ngữ lập trình.",
        "Để tránh sử dụng các phép toán số học."
      ],
      answer: 0,
      explanation: "Biến giúp lưu trữ dữ liệu tạm thời, đặt tên gợi nhớ và tái sử dụng giá trị trong tính toán."
    },
    {
      id: "H-17-37", grade: "10", lesson: "17", level: "H",
      question: "Điều gì xảy ra khi gán một giá trị mới cho một biến đã tồn tại?",
      options: [
        "Biến sẽ tạo thêm một bản sao mới.",
        "Giá trị cũ sẽ được thay thế bởi giá trị mới.",
        "Giá trị mới được lưu trữ ở địa chỉ bộ nhớ mới.",
        "Lỗi xảy ra vì biến không thể thay đổi giá trị."
      ],
      answer: 1,
      explanation: "Khi gán lại giá trị cho biến, giá trị cũ bị ghi đè/thay thế bởi giá trị mới."
    },
    {
      id: "H-17-38", grade: "10", lesson: "17", level: "H",
      question: "Phép toán // trong Python được sử dụng để làm gì?",
      options: [
        "Tính phần nguyên của phép chia.",
        "Tính phần dư của phép chia.",
        "Chia hai số và trả về kết quả dưới dạng số thực.",
        "So sánh hai giá trị."
      ],
      answer: 0,
      explanation: "// là phép chia lấy phần nguyên (còn % là chia lấy phần dư)."
    },
    {
      id: "V-17-39", grade: "10", lesson: "17", level: "V",
      question: "Đoạn mã sau thực hiện những gì?",
      code: "a = 10\nb = 3\nc = a // b + a % b\nprint(c)",
      options: [
        "In ra phần nguyên của phép chia a // b.",
        "In ra tổng của phần nguyên và phần dư phép chia a cho b.",
        "Lỗi do cú pháp sai.",
        "In ra giá trị a % b."
      ],
      answer: 1,
      explanation: "c = (10 // 3) + (10 % 3) = 3 + 1 = 4, là tổng của phần nguyên và phần dư."
    },
    {
      id: "V-17-40", grade: "10", lesson: "17", level: "V",
      question: "Đầu ra của đoạn mã sau là gì?",
      code: "x = 5\ny = 10\nx = x + y\ny = x - y\nx = x - y\nprint(x, y)",
      options: ["5 10", "10 5", "15 5", "5 15"],
      answer: 1,
      explanation: "Đây là thuật toán hoán đổi giá trị 2 biến: x = 15 -> y = 15 - 10 = 5 -> x = 15 - 5 = 10. Kết quả: 10 5."
    },

    // ==================== TIN HỌC 10 - BÀI 18 ====================
    {
      id: "B-18-41", grade: "10", lesson: "18", level: "B",
      question: "Trong ngôn ngữ lập trình Python, câu lệnh nào được sử dụng để đưa dữ liệu ra màn hình?",
      options: ["input()", "print()", "type()", "write()"],
      answer: 1,
      explanation: "print() dùng để xuất dữ liệu ra màn hình; input() dùng để nhập từ bàn phím."
    },
    {
      id: "B-18-42", grade: "10", lesson: "18", level: "B",
      question: "Lệnh input() dùng để nhập dữ liệu từ bàn phím. Giá trị nhận được từ lệnh này mặc định luôn thuộc kiểu dữ liệu nào?",
      options: [
        "Số nguyên (int)",
        "Số thực (float)",
        "Xâu kí tự (str)",
        "Logic (bool)"
      ],
      answer: 2,
      explanation: "Hàm input() luôn trả về kiểu xâu kí tự (str), dù người dùng nhập chữ hay số."
    },
    {
      id: "B-18-43", grade: "10", lesson: "18", level: "B",
      question: "Để kiểm tra kiểu dữ liệu của một biến trong Python, ta sử dụng lệnh nào?",
      options: ["type()", "class()", "check()", "int()"],
      answer: 0,
      explanation: "Hàm type(tên_biến) trả về kiểu dữ liệu hiện tại của biến."
    },
    {
      id: "B-18-44", grade: "10", lesson: "18", level: "B",
      question: "Kiểu dữ liệu lôgic (bool) trong Python chỉ nhận các giá trị nào sau đây?",
      options: [
        "Đúng và Sai",
        "1 và 0",
        "True và False",
        "Yes và No"
      ],
      answer: 2,
      explanation: "Kiểu bool trong Python chỉ có hai hằng giá trị là True và False (viết hoa chữ cái đầu)."
    },
    {
      id: "B-18-45", grade: "10", lesson: "18", level: "B",
      question: "Hàm nào dùng để chuyển đổi một xâu kí tự chứa số nguyên sang kiểu số nguyên?",
      options: ["float()", "str()", "bool()", "int()"],
      answer: 3,
      explanation: "Hàm int() ép kiểu sang số nguyên."
    },
    {
      id: "H-18-46", grade: "10", lesson: "18", level: "H",
      question: "Biểu thức so sánh 3 > 2 trong Python sẽ trả về kết quả thuộc kiểu dữ liệu nào?",
      options: ["int", "float", "str", "bool"],
      answer: 3,
      explanation: "Các phép so sánh (>, <, ==...) luôn trả về giá trị logic True/False thuộc kiểu bool."
    },
    {
      id: "H-18-47", grade: "10", lesson: "18", level: "H",
      question: "Khi thực hiện lệnh int(\"10.35\"), kết quả nhận được là gì?",
      options: ["10", "10.35", "Báo lỗi (ValueError)", "\"10\""],
      answer: 2,
      explanation: "int() không thể chuyển trực tiếp xâu chứa dấu chấm thập phân như \"10.35\", sẽ gây lỗi ValueError."
    },
    {
      id: "H-18-48", grade: "10", lesson: "18", level: "H",
      question: "Lệnh nào sau đây sẽ báo lỗi khi thực thi?",
      options: [
        "float(\"123.56\")",
        "str(12+34)",
        "int(\"12+45\")",
        "float(8)"
      ],
      answer: 2,
      explanation: "\"12+45\" là xâu chứa dấu +, không phải biểu diễn một số nguyên hợp lệ nên int(\"12+45\") sẽ báo lỗi ValueError."
    },
    {
      id: "V-18-49", grade: "10", lesson: "18", level: "V",
      question: "Để viết chương trình nhập một số tự nhiên n từ bàn phím để tính toán, câu lệnh nào sau đây là chính xác nhất?",
      options: [
        'n = input("Nhập n: ")',
        'n = int(input("Nhập n: "))',
        'n = float(input("Nhập n: "))',
        'n = str(input("Nhập n: "))'
      ],
      answer: 1,
      explanation: "Số tự nhiên là số nguyên nên cần kết hợp int(input(...)) để ép kiểu."
    },
    {
      id: "V-18-50", grade: "10", lesson: "18", level: "V",
      question: "Muốn nhập vào một số thực x (ví dụ: điểm trung bình, chiều cao) để tính toán, ta cần dùng lệnh chuyển đổi nào kết hợp với input?",
      options: [
        "x = int(input())",
        "x = type(input())",
        "x = float(input())",
        "x = bool(input())"
      ],
      answer: 2,
      explanation: "Số thực dùng hàm float() kết hợp với input(): x = float(input())."
    },

    // ==================== NÂNG CẤP HIỂU & VẬN DỤNG - TIN HỌC 11 ====================
    {
      id: "H-11-11", grade: "11", lesson: "11", level: "H",
      question: "Nhà trường bổ sung thêm cột 'EmailPhuHuynh' vào bảng HocSinh trong hệ QTCSDL, nhưng các chức năng xem điểm và in danh sách lớp của phần mềm ứng dụng vẫn chạy bình thường mà không cần viết lại mã nguồn. Điều này minh họa trực tiếp cho thuộc tính nào?",
      options: [
        "Tính bảo mật và an toàn",
        "Tính độc lập dữ liệu",
        "Tính nhất quán dữ liệu",
        "Tính toàn vẹn dữ liệu"
      ],
      answer: 1,
      explanation: "Thay đổi cấu trúc lưu trữ dữ liệu mà không phải sửa phần mềm ứng dụng là biểu hiện của tính độc lập dữ liệu."
    },
    {
      id: "V-11-12", grade: "11", lesson: "11", level: "V",
      question: "Một bạn nhập điểm Văn là 12.5 vào hệ thống và phần mềm tự động từ chối lưu vì vượt quá thang điểm 10. Cơ chế này đang bảo vệ thuộc tính nào của CSDL?",
      options: [
        "Tính không dư thừa",
        "Tính độc lập",
        "Tính toàn vẹn",
        "Tính phân tán"
      ],
      answer: 2,
      explanation: "Kiểm tra giá trị hợp lệ (miền giá trị 0..10) trước khi lưu là ràng buộc thuộc tính toàn vẹn."
    },
    {
      id: "H-12-11", grade: "11", lesson: "12", level: "H",
      question: "So với hệ CSDL tập trung, tại sao hệ CSDL phân tán thường khó đảm bảo tính nhất quán dữ liệu hơn?",
      options: [
        "Vì hệ CSDL phân tán không có hệ QTCSDL",
        "Vì dữ liệu nằm ở nhiều trạm khác nhau nên cần cơ chế đồng bộ phức tạp khi có cập nhật",
        "Vì hệ CSDL phân tán chỉ lưu trữ văn bản thuần túy",
        "Vì người dùng không thể truy cập từ xa"
      ],
      answer: 1,
      explanation: "Khi một bản ghi thay đổi ở trạm này, hệ thống phải đồng bộ kịp thời sang các trạm khác để tránh lệch dữ liệu."
    },
    {
      id: "V-12-12", grade: "11", lesson: "12", level: "V",
      question: "Một trường học lưu toàn bộ điểm và hồ sơ trên một máy chủ đặt tại phòng thiết bị; giáo viên các lớp dùng trình duyệt web để nhập điểm qua mạng nội bộ. Mô hình này thuộc loại nào?",
      options: [
        "Hệ CSDL phân tán không cần mạng",
        "Hệ CSDL tập trung theo kiến trúc khách - chủ",
        "Lưu trữ thủ công bằng tệp rời rạc",
        "Mạng ngang hàng không có máy chủ"
      ],
      answer: 1,
      explanation: "Dữ liệu tập trung tại 1 máy chủ duy nhất, trình duyệt trên máy giáo viên là phần mềm khách gửi yêu cầu đến máy chủ."
    },
    {
      id: "H-13-11", grade: "11", lesson: "13", level: "H",
      question: "Trong CSDL gồm bảng LopHoc(MaLop, TenLop) và HocSinh(MaHS, HoTen, MaLop), nếu lớp '10A07' đang có 46 học sinh thì điều gì xảy ra khi cố xóa dòng '10A07' khỏi bảng LopHoc?",
      options: [
        "Xóa bình thường và tên học sinh tự biến mất",
        "Hệ QTCSDL sẽ cảnh báo/chặn xóa để bảo vệ toàn vẹn tham chiếu khóa ngoại",
        "Khóa chính của bảng LopHoc tự đổi sang TenLop",
        "Bảng HocSinh tự động chuyển sang hệ CSDL phân tán"
      ],
      answer: 1,
      explanation: "Do MaLop ở HocSinh đang tham chiếu tới LopHoc(MaLop), việc xóa lớp đang có học sinh sẽ vi phạm ràng buộc khóa ngoại."
    },
    {
      id: "V-13-12", grade: "11", lesson: "13", level: "V",
      question: "Bảng DangKyCLB(MaHS, MaCLB, HocKy, NgayDangKy) lưu việc đăng ký câu lạc bộ, biết rằng một học sinh có thể tham gia nhiều CLB và có thể đăng ký lại cùng CLB đó ở các học kỳ khác nhau. Khóa chính phù hợp nhất là gì?",
      options: [
        "Chỉ cần cột MaHS",
        "Chỉ cần cột MaCLB",
        "Bộ ba (MaHS, MaCLB, HocKy)",
        "Cột NgayDangKy"
      ],
      answer: 2,
      explanation: "Vì một học sinh có thể tham gia nhiều CLB và lặp lại ở các học kỳ khác nhau, chỉ bộ ba (MaHS, MaCLB, HocKy) mới xác định duy nhất mỗi lượt đăng ký."
    },
    {
      id: "H-14-11", grade: "11", lesson: "14", level: "H",
      question: "Một người chạy nhầm câu lệnh: UPDATE Diem SET Diem = 10; (quên viết mệnh đề WHERE). Hậu quả gì sẽ xảy ra?",
      options: [
        "SQL báo lỗi cú pháp và không sửa dòng nào",
        "Chỉ dòng đầu tiên trong bảng bị đổi thành 10",
        "Toàn bộ mọi bản ghi trong bảng Diem đều bị sửa cột Diem thành 10",
        "Bảng Diem bị xóa khỏi CSDL"
      ],
      answer: 2,
      explanation: "Khi thiếu WHERE trong UPDATE, hệ QTCSDL sẽ áp dụng thay đổi lên tất cả các hàng trong bảng."
    },
    {
      id: "V-14-12", grade: "11", lesson: "14", level: "V",
      question: "Đầu năm học mới, nhà trường muốn xóa hết các dòng dữ liệu cũ trong bảng TamThoi nhưng vẫn giữ lại cấu trúc các cột của bảng để nhập dữ liệu mới. Nên dùng lệnh nào?",
      options: [
        "DROP TABLE TamThoi;",
        "DELETE FROM TamThoi;",
        "ALTER TABLE TamThoi;",
        "SELECT * FROM TamThoi;"
      ],
      answer: 1,
      explanation: "DELETE FROM TamThoi; xóa toàn bộ dữ liệu nhưng giữ nguyên cấu trúc bảng; DROP TABLE sẽ xóa luôn cả bảng."
    },
    {
      id: "H-15-11", grade: "11", lesson: "15", level: "H",
      question: "Một công ty có 10 nhân viên nhưng tất cả đều dùng chung một tài khoản 'nhanvien' để đăng nhập vào CSDL. Rủi ro lớn nhất về mặt quản lý khi xảy ra sai sót dữ liệu là gì?",
      options: [
        "CSDL bị đầy dung lượng ngay lập tức",
        "Không thể truy vết từ tệp nhật ký xem chính xác cá nhân nào đã thực hiện thao tác sửa/xóa",
        "Không thể thực hiện câu lệnh SELECT",
        "Mạng Internet bị ngắt kết nối"
      ],
      answer: 1,
      explanation: "Dùng chung tài khoản khiến tệp nhật ký chỉ ghi nhận tên 'nhanvien', không xác định được người chịu trách nhiệm cụ thể."
    },
    {
      id: "V-15-12", grade: "11", lesson: "15", level: "V",
      question: "Hệ thống sao lưu đầy đủ vào Chủ Nhật và sao lưu tăng dần vào tối các ngày thứ Hai, thứ Ba, thứ Tư. Sáng thứ Năm ổ cứng bị hỏng. Để khôi phục đủ dữ liệu mới nhất đến tối thứ Tư, quản trị viên cần những bản sao lưu nào?",
      options: [
        "Chỉ cần bản sao lưu tăng dần tối thứ Tư",
        "Chỉ cần bản sao lưu đầy đủ ngày Chủ Nhật",
        "Bản sao lưu đầy đủ Chủ Nhật cộng thêm các bản tăng dần thứ Hai, thứ Ba, thứ Tư",
        "Chỉ cần tệp nhật ký hoạt động"
      ],
      answer: 2,
      explanation: "Sao lưu tăng dần chỉ chứa phần thay đổi sau lần sao lưu gần nhất, nên cần bản đầy đủ gốc (Chủ Nhật) nối tiếp đủ các bản tăng dần đến thứ Tư."
    },

    // ==================== NÂNG CẤP HIỂU & VẬN DỤNG - TIN HỌC 10 ====================
    {
      id: "H-08-11", grade: "10", lesson: "08", level: "H",
      question: "Trong một phòng thực hành Tin học có 40 máy tính nối dây vào một thiết bị trung tâm để chia sẻ tệp nội bộ, sau đó thiết bị này nối với một thiết bị khác để ra Internet. Hai thiết bị mạng đó lần lượt là gì?",
      options: [
        "Máy in và Máy chủ",
        "Switch (bộ chuyển mạch) và Router (bộ định tuyến)",
        "Bàn phím và Chuột",
        "Cáp quang và Ổ cứng"
      ],
      answer: 1,
      explanation: "Switch dùng kết nối các thiết bị trong cùng mạng LAN phòng máy; Router dùng kết nối mạng LAN ra mạng khác / Internet."
    },
    {
      id: "V-08-12", grade: "10", lesson: "08", level: "V",
      question: "Một nông trại lắp cảm biến độ ẩm đất tự động gửi dữ liệu lên điện thoại của chủ vườn qua Wi-Fi để bật máy bơm từ xa. Hệ thống này ứng dụng trực tiếp công nghệ nào?",
      options: [
        "Mạng LAN ngoại tuyến",
        "Internet vạn vật (IoT) kết hợp mạng máy tính",
        "Phần mềm soạn thảo văn bản",
        "Sao lưu tăng dần"
      ],
      answer: 1,
      explanation: "Các cảm biến và thiết bị vật lý gắn kết nối mạng để thu thập, truyền dữ liệu và điều khiển từ xa là ứng dụng điển hình của IoT."
    },
    {
      id: "H-09-11", grade: "10", lesson: "09", level: "H",
      question: "Bạn nhận được tin nhắn: 'Tài khoản của bạn sẽ bị khóa sau 15 phút, bấm ngay vào link http://faceb00k-xacminh.xyz để xác nhận mật khẩu'. Dấu hiệu nào chứng tỏ đây là lừa đảo (Phishing)?",
      options: [
        "Tên miền giả mạo (chữ 'o' thành số '0', đuôi .xyz) và tạo áp lực tâm lý thúc giục gấp",
        "Tin nhắn gửi vào ban ngày",
        "Đường link bắt đầu bằng chữ http",
        "Tin nhắn có nhắc đến thời gian 15 phút"
      ],
      answer: 0,
      explanation: "Kẻ gian thường dùng tên miền na ná tên thật (faceb00k) và hù dọa khóa tài khoản gấp để nạn nhân mất bình tĩnh."
    },
    {
      id: "V-09-12", grade: "10", lesson: "09", level: "V",
      question: "Nếu lỡ tải về và chạy một tệp lạ nghi chứa mã độc trên máy tính đang kết nối mạng trường, hành động xử lý đúng nhất ngay lúc đó là gì?",
      options: [
        "Gửi tệp đó cho bạn bè kiểm tra giúp",
        "Ngắt kết nối mạng (Wi-Fi/dây mạng) để tránh lây lan và báo ngay cho giáo viên / bộ phận kỹ thuật",
        "Tắt màn hình nhưng vẫn để máy chạy bình thường",
        "Đăng nhập ngay vào tất cả tài khoản ngân hàng và mạng xã hội"
      ],
      answer: 1,
      explanation: "Ngắt mạng giúp cô lập mã độc không lây sang các máy khác trong mạng LAN, sau đó báo bộ phận kỹ thuật xử lý."
    },
    {
      id: "H-16-31", grade: "10", lesson: "16", level: "H",
      question: "Khi chạy dòng lệnh sau trong Python, kết quả là gì?",
      code: 'Print("Xin chao")',
      options: [
        "In ra màn hình: Xin chao",
        "In ra màn hình: \"Xin chao\"",
        "Báo lỗi NameError vì Python phân biệt chữ hoa chữ thường (lệnh đúng là print)",
        "Không in gì cả và cũng không báo lỗi"
      ],
      answer: 2,
      explanation: "Python phân biệt chữ hoa và chữ thường; tên hàm chuẩn là print() viết thường hoàn toàn."
    },
    {
      id: "V-16-32", grade: "10", lesson: "16", level: "V",
      question: "Đoạn lệnh Python sau in ra kết quả nào trên màn hình?",
      code: 'print(10 // 3, 10 / 2)',
      options: [
        "3 5",
        "3 5.0",
        "3.33 5.0",
        "1 5.0"
      ],
      answer: 1,
      explanation: "10 // 3 chia lấy phần nguyên được 3; 10 / 2 chia thực luôn trả về float 5.0."
    },
    {
      id: "H-17-41", grade: "10", lesson: "17", level: "H",
      question: "Trong các tên biến sau đây, tên biến nào ĐÚNG quy tắc đặt tên trong Python?",
      options: [
        "10a7_diem",
        "diem-tin-hoc",
        "diem_tin_10",
        "class"
      ],
      answer: 2,
      explanation: "Tên biến không được bắt đầu bằng số (loại 10a7_diem), không chứa dấu gạch ngang '-' (loại diem-tin-hoc), không trùng từ khóa (loại class)."
    },
    {
      id: "V-17-42", grade: "10", lesson: "17", level: "V",
      question: "Kết quả in ra của đoạn chương trình Python sau là bao nhiêu?",
      code: "a = 4\nb = a + 2\na = b * 2\nprint(a + b)",
      options: [
        "10",
        "14",
        "18",
        "20"
      ],
      answer: 2,
      explanation: "a = 4 -> b = 6 -> a được gán lại bằng 6 * 2 = 12 -> a + b = 12 + 6 = 18."
    },
    {
      id: "H-18-51", grade: "10", lesson: "18", level: "H",
      question: "Một học sinh viết đoạn mã sau và lần lượt nhập từ bàn phím số 3 rồi số 4. Kết quả in ra màn hình là gì?",
      code: "a = input()\nb = input()\nprint(a + b)",
      options: [
        "7",
        "34",
        "3 + 4",
        "Báo lỗi ValueError"
      ],
      answer: 1,
      explanation: "Vì quên ép kiểu int(), a là xâu '3' và b là xâu '4'. Phép + giữa hai xâu sẽ nối thành '34'."
    },
    {
      id: "V-18-52", grade: "10", lesson: "18", level: "V",
      question: "Cho biến s = \"7.5\". Muốn chuyển s thành số nguyên 7 mà không bị báo lỗi ValueError, ta viết biểu thức nào?",
      options: [
        "int(s)",
        "str(int(s))",
        "int(float(s))",
        "float(s)"
      ],
      answer: 2,
      explanation: "int(\"7.5\") sẽ báo lỗi; cần chuyển sang số thực float(\"7.5\") = 7.5 trước rồi mới dùng int(7.5) = 7."
    }
  ],

  trueFalse: [
    // ==================== TIN HỌC 11 ====================
    {
      id: "DS-11", grade: "11", lesson: "11",
      title: "Nâng cấp phần mềm quản lý bán hàng",
      stem: "Một cửa hàng tiện lợi đang sử dụng phần mềm quản lý cũ, trong đó dữ liệu hàng hóa được lưu trong các tệp văn bản (.txt) và các trường thông tin (Tên hàng, Giá, Số lượng) được ngăn cách nhau bởi dấu phẩy (,). Khi cửa hàng muốn nhập thêm các mặt hàng nhập khẩu có tên chứa dấu phẩy (ví dụ: \"Bánh quy, vị cam\"), phần mềm bị lỗi khi đọc dữ liệu. Người lập trình báo rằng phải sửa lại mã nguồn của phần mềm để chuyển sang dùng dấu chấm phẩy (;) làm dấu ngăn cách thì mới hoạt động được. Dựa trên tình huống này, trả lời đúng/sai cho các phát biểu sau:",
      items: [
        {
          label: "a",
          text: "Tình huống trên cho thấy phần mềm và dữ liệu của cửa hàng đang có sự phụ thuộc lẫn nhau, chưa đạt được tính độc lập dữ liệu.",
          answer: true,
          explanation: "Đúng. Thay đổi cấu trúc lưu trữ (dấu ngăn cách) buộc phải sửa mã nguồn phần mềm."
        },
        {
          label: "b",
          text: "Để giải quyết vấn đề lâu dài, cửa hàng chỉ cần cấm nhân viên nhập tên hàng có dấu phẩy mà không cần thay đổi cách tổ chức lưu trữ.",
          answer: false,
          explanation: "Sai. Đây chỉ là giải pháp đối phó tạm thời, không khắc phục được hạn chế của việc lưu trữ bằng tệp văn bản."
        },
        {
          label: "c",
          text: "Nếu dữ liệu được truy cập thông qua một lớp trung gian do hệ QTCSDL quản lý, việc thay đổi cách lưu trữ có thể được xử lý mà không phải sửa mọi mô-đun ứng dụng.",
          answer: true,
          explanation: "Đúng. Hệ QTCSDL đóng vai trò trung gian đảm bảo tính độc lập dữ liệu."
        },
        {
          label: "d",
          text: "Việc sửa đổi phần mềm mỗi khi cấu trúc dữ liệu thay đổi giúp tiết kiệm thời gian và công sức bảo trì hệ thống.",
          answer: false,
          explanation: "Sai. Việc này gây tốn kém thời gian, chi phí và dễ phát sinh lỗi."
        }
      ]
    },
    {
      id: "DS-12", grade: "11", lesson: "12",
      title: "Tình huống về Hệ quản trị cơ sở dữ liệu (QTCSDL)",
      stem: "Một công ty đang triển khai hệ quản trị cơ sở dữ liệu (QTCSDL) để quản lý dữ liệu khách hàng. Hệ thống yêu cầu phải bảo vệ dữ liệu và cho phép nhiều người dùng truy cập đồng thời. Xác định câu đúng/sai về các chức năng của hệ QTCSDL trong tình huống trên:",
      items: [
        {
          label: "a",
          text: "Hệ QTCSDL cung cấp các công cụ để kiểm soát quyền truy cập dữ liệu và đảm bảo chỉ những người có quyền mới được phép sửa đổi dữ liệu.",
          answer: true,
          explanation: "Đúng. Đây là chức năng bảo mật và phân quyền của hệ QTCSDL."
        },
        {
          label: "b",
          text: "Người quản trị hoặc người được phân quyền có thể dùng chức năng định nghĩa dữ liệu để tạo và thay đổi cấu trúc CSDL.",
          answer: true,
          explanation: "Đúng. Chức năng định nghĩa dữ liệu cho phép tạo và sửa cấu trúc bảng."
        },
        {
          label: "c",
          text: "Hệ QTCSDL có thể giúp đảm bảo tính nhất quán của dữ liệu khi nhiều người dùng truy cập và sửa đổi dữ liệu đồng thời bằng cách kiểm soát truy cập đồng thời.",
          answer: true,
          explanation: "Đúng. Kiểm soát truy cập đồng thời (concurrency control) giúp tránh xung đột dữ liệu."
        },
        {
          label: "d",
          text: "Để đảm bảo an toàn dữ liệu, công ty không cần thiết phải thực hiện sao lưu định kỳ vì dữ liệu được lưu trữ trên một máy chủ duy nhất và có thể phục hồi nhanh chóng.",
          answer: false,
          explanation: "Sai. Lưu trên một máy chủ duy nhất vẫn có nguy cơ hỏng ổ cứng/cháy nổ, bắt buộc phải sao lưu định kỳ."
        }
      ]
    },
    {
      id: "DS-13", grade: "11", lesson: "13",
      title: "CSDL quản lý học sinh và lớp học",
      stem: "Trường THPT Mạc Đĩnh Chi muốn xây dựng một cơ sở dữ liệu để quản lý thông tin học sinh và lớp học. Hệ thống cần lưu thông tin:\n• Bảng HocSinh với các thuộc tính: MaHS (khóa chính), Ten, NgaySinh, MaLop.\n• Bảng LopHoc với các thuộc tính: MaLop (khóa chính), TenLop, GVCN.",
      items: [
        {
          label: "a",
          text: "Dữ liệu trong cơ sở dữ liệu quan hệ được tổ chức dưới dạng bảng (table).",
          answer: true,
          explanation: "Đúng. Bảng là cấu trúc lưu trữ cơ bản của CSDL quan hệ."
        },
        {
          label: "b",
          text: "Khóa chính (Primary Key) trong bảng HocSinh có thể lặp lại ở một số bản ghi nếu không cần tính duy nhất.",
          answer: false,
          explanation: "Sai. Khóa chính bắt buộc phải duy nhất ở mọi bản ghi."
        },
        {
          label: "c",
          text: "Cột MaLop trong bảng HocSinh là một khóa ngoại (Foreign Key) liên kết với bảng LopHoc.",
          answer: true,
          explanation: "Đúng. MaLop tham chiếu tới khóa chính LopHoc(MaLop)."
        },
        {
          label: "d",
          text: "Mỗi lớp chỉ có thể liên kết với một học sinh; đây là quan hệ một - một (1-1).",
          answer: false,
          explanation: "Sai. Một lớp có nhiều học sinh -> quan hệ một - nhiều (1-N)."
        }
      ]
    },
    {
      id: "DS-14", grade: "11", lesson: "14",
      title: "Quản lý điểm học sinh với SQL",
      stem: "Một trường THPT xây dựng CSDL gồm các bảng: HocSinh(MaHS, HoTen, NgaySinh, MaLop), MonHoc(MaMon, TenMon) và Diem(MaHS, MaMon, HocKy, Diem). Trong bảng Diem, mỗi học sinh có một bản ghi cho từng môn và học kỳ.",
      items: [
        {
          label: "a",
          text: "MaHS là trường phù hợp để làm khóa chính của bảng HocSinh.",
          answer: true,
          explanation: "Đúng. Mỗi học sinh có một mã số riêng duy nhất."
        },
        {
          label: "b",
          text: "MaMon trong bảng Diem có thể là khóa ngoại tham chiếu đến MonHoc(MaMon).",
          answer: true,
          explanation: "Đúng. MaMon liên kết bảng Diem với bảng MonHoc."
        },
        {
          label: "c",
          text: "Nếu mỗi học sinh chỉ có một điểm cho mỗi môn trong mỗi học kỳ, có thể chọn bộ ba (MaHS, MaMon, HocKy) làm khóa chính của bảng Diem.",
          answer: true,
          explanation: "Đúng. Bộ ba này xác định duy nhất một bản ghi điểm."
        },
        {
          label: "d",
          text: "Câu lệnh SELECT * FROM HocSinh WHERE MaHS = 'HS001' dùng để cập nhật thông tin học sinh HS001.",
          answer: false,
          explanation: "Sai. SELECT dùng để truy vấn/xem dữ liệu, muốn cập nhật phải dùng UPDATE."
        }
      ]
    },
    {
      id: "DS-15", grade: "11", lesson: "15",
      title: "Phân quyền và theo dõi hoạt động trên website âm nhạc",
      stem: "Website có các nhóm người dùng: khách chỉ tìm kiếm và xem; moderator được thêm bản nhạc mới; nhóm quản lí được sửa hoặc xóa dữ liệu theo nhiệm vụ; quản trị viên quản lí toàn hệ thống. Xác định đúng/sai:",
      items: [
        {
          label: "a",
          text: "Tài khoản khách chỉ cần quyền xem dữ liệu công khai, không cần quyền cập nhật.",
          answer: true,
          explanation: "Đúng. Khách chỉ tra cứu nên chỉ cấp quyền đọc (SELECT)."
        },
        {
          label: "b",
          text: "Moderator cần có quyền xóa mọi bản ghi để thêm một bản nhạc mới.",
          answer: false,
          explanation: "Sai. Thêm bản nhạc mới chỉ cần quyền INSERT, không cần quyền xóa mọi bản ghi."
        },
        {
          label: "c",
          text: "Moderator chỉ cần quyền thêm bản nhạc theo nhiệm vụ; không mặc nhiên cần quyền xóa mọi dữ liệu.",
          answer: true,
          explanation: "Đúng. Phân quyền đúng theo nhiệm vụ được giao."
        },
        {
          label: "d",
          text: "Quản trị viên cần được cấp quyền phù hợp để quản lí tài khoản và cấu hình toàn hệ thống.",
          answer: true,
          explanation: "Đúng. Quản trị viên cần quyền cao nhất để vận hành, phân quyền hệ thống."
        }
      ]
    },

    // ==================== TIN HỌC 10 ====================
    {
      id: "DS-08", grade: "10", lesson: "08",
      title: "Bảo vệ thông tin cá nhân trên Internet",
      stem: "Để bảo vệ thông tin cá nhân khi sử dụng Internet, bạn nên thực hiện các hành động sau. Hãy xác định mỗi hành động là Đúng hay Sai:",
      items: [
        {
          label: "a",
          text: "Sử dụng mật khẩu mạnh và thay đổi định kỳ.",
          answer: true,
          explanation: "Đúng. Mật khẩu mạnh và thay đổi định kỳ giúp tăng cường an toàn tài khoản."
        },
        {
          label: "b",
          text: "Chia sẻ thông tin cá nhân trên các diễn đàn công cộng.",
          answer: false,
          explanation: "Sai. Chia sẻ công khai dễ bị kẻ xấu lợi dụng, đánh cắp danh tính."
        },
        {
          label: "c",
          text: "Kết bạn với người lạ trên mạng xã hội mà không xác minh danh tính.",
          answer: false,
          explanation: "Sai. Kết bạn bừa bãi dễ gặp tài khoản giả mạo, lừa đảo."
        },
        {
          label: "d",
          text: "Kích hoạt xác thực hai yếu tố cho các tài khoản quan trọng.",
          answer: true,
          explanation: "Đúng. Xác thực 2 yếu tố (2FA) tạo thêm lớp bảo vệ vững chắc."
        }
      ]
    },
    {
      id: "DS-09", grade: "10", lesson: "09",
      title: "Tình huống an toàn mạng xã hội của Lan",
      stem: "Lan là học sinh lớp 10 tại trường THPT, thường xuyên sử dụng mạng xã hội để giao tiếp với bạn bè và tham gia các nhóm học tập. Một ngày, Lan nhận được lời mời kết bạn từ một tài khoản lạ, và bạn này bắt đầu hỏi các thông tin cá nhân như ngày sinh, địa chỉ, và số điện thoại. Lan cũng muốn chia sẻ hình ảnh gia đình lên mạng xã hội để bạn bè xem, nhưng đang băn khoăn liệu có an toàn hay không. Hãy xác định mỗi hành động là Đúng hay Sai:",
      items: [
        {
          label: "a",
          text: "Đặt mật khẩu dễ nhớ, liên quan đến ngày sinh hoặc tên của bạn.",
          answer: false,
          explanation: "Sai. Mật khẩu gắn với ngày sinh/tên rất dễ bị đoán ra."
        },
        {
          label: "b",
          text: "Không kết bạn với người lạ hoặc tài khoản không rõ danh tính.",
          answer: true,
          explanation: "Đúng. Hạn chế tiếp xúc người lạ giúp tránh rủi ro bị khai thác thông tin."
        },
        {
          label: "c",
          text: "Chia sẻ tất cả thông tin cá nhân lên mạng để bạn bè dễ liên lạc.",
          answer: false,
          explanation: "Sai. Không nên công khai SĐT, địa chỉ, ngày sinh lên mạng xã hội."
        },
        {
          label: "d",
          text: "Thường xuyên kiểm tra và cập nhật quyền riêng tư trên các tài khoản mạng xã hội.",
          answer: true,
          explanation: "Đúng. Kiểm soát quyền riêng tư giúp giới hạn người xem bài đăng và thông tin."
        }
      ]
    },
    {
      id: "DS-16", grade: "10", lesson: "16",
      title: "Thử nghiệm các chế độ làm việc trong Python",
      stem: "Bạn đang học lập trình Python và muốn thử nghiệm các tính năng cơ bản của Python trong môi trường lập trình:",
      items: [
        {
          label: "a",
          text: "Lệnh print() trong Python chỉ có chức năng in thông tin ra màn hình.",
          answer: true,
          explanation: "Đúng. print() là hàm xuất dữ liệu ra màn hình."
        },
        {
          label: "b",
          text: "Trong chế độ gõ lệnh trực tiếp, bạn có thể nhập và thực thi lệnh Python ngay lập tức.",
          answer: true,
          explanation: "Đúng. Interactive mode chạy từng lệnh ngay khi nhấn Enter."
        },
        {
          label: "c",
          text: "Bạn cần sử dụng chế độ soạn thảo khi chỉ muốn thử nghiệm một phép toán đơn giản như 3 + 5.",
          answer: false,
          explanation: "Sai. Thử phép toán đơn giản nên dùng chế độ gõ lệnh trực tiếp cho nhanh."
        },
        {
          label: "d",
          text: "Bạn muốn xuất tổng của các số 10 và 20 ra màn hình. Trước tiên bạn phải gán biến S=10+20 sau đó dùng câu lệnh print(S) để xuất giá trị của S ra màn hình.",
          answer: false,
          explanation: "Sai. Có thể dùng trực tiếp print(10 + 20) mà không bắt buộc phải gán biến S."
        }
      ]
    },
    {
      id: "DS-17", grade: "10", lesson: "17",
      title: "Biến và phép toán trong Python",
      stem: "Hùng là học sinh, đang học lập trình Python trong môn Tin học. Hùng được yêu cầu viết chương trình tính tổng, thương và phần dư của hai số nguyên. Hùng thắc mắc về cách Python xử lý biến và các phép toán. Hãy trả lời đúng/sai cho các phát biểu sau:",
      items: [
        {
          label: "a",
          text: "Biến là một vùng nhớ dùng để lưu trữ dữ liệu và có thể thay đổi giá trị trong quá trình thực thi chương trình.",
          answer: true,
          explanation: "Đúng. Giá trị của biến có thể thay đổi qua các lệnh gán."
        },
        {
          label: "b",
          text: "Python tự động xác định kiểu dữ liệu của biến dựa trên giá trị được gán.",
          answer: true,
          explanation: "Đúng. Python là ngôn ngữ định kiểu động (dynamic typing)."
        },
        {
          label: "c",
          text: "Phép toán % trong Python được sử dụng để tìm thương của phép chia hai số.",
          answer: false,
          explanation: "Sai. % dùng để tìm phần dư; // hoặc / mới tìm thương."
        },
        {
          label: "d",
          text: "Lệnh gán giá trị cho biến có thể thay đổi nội dung của biến mà không cần khai báo lại.",
          answer: true,
          explanation: "Đúng. Chỉ cần viết ten_bien = gia_tri_moi."
        }
      ]
    },
    {
      id: "DS-18", grade: "10", lesson: "18",
      title: "Chuyển đổi kiểu dữ liệu trong Python",
      stem: "Lan đang thực hành chuyển đổi kiểu dữ liệu và gỡ lỗi (debug) cho một đoạn chương trình Python với các lệnh int(), float(), str(). Hãy xác định tính đúng/sai của các nhận định sau:",
      items: [
        {
          label: "a",
          text: "Lệnh int(\"15\") và lệnh int(15.8) đều trả về cùng một kết quả là số nguyên 15.",
          answer: true,
          explanation: "Đúng. int(\"15\") = 15 và int(15.8) cắt phần thập phân còn 15."
        },
        {
          label: "b",
          text: "Lệnh int(\"10.5\") sẽ báo lỗi chương trình (ValueError) vì lệnh int() không thể chuyển đổi trực tiếp xâu kí tự chứa dấu chấm thập phân.",
          answer: true,
          explanation: "Đúng. Muốn chuyển \"10.5\" thành int phải qua float: int(float(\"10.5\"))."
        },
        {
          label: "c",
          text: "Lệnh str(3 > 5) sẽ trả về một xâu kí tự là \"False\".",
          answer: true,
          explanation: "Đúng. 3 > 5 cho giá trị False, chuyển qua str() thành xâu \"False\"."
        },
        {
          label: "d",
          text: "Lệnh float() chỉ có thể chuyển đổi các xâu kí tự số, không thể chuyển đổi số nguyên thành số thực.",
          answer: false,
          explanation: "Sai. float(8) hoàn toàn hợp lệ và trả về 8.0."
        }
      ]
    }
  ],

  essay: [
    // ==================== TIN HỌC 11 ====================
    {
      id: "TL-11", grade: "11", lesson: "11",
      title: "Tính độc lập dữ liệu trong quản lý điểm",
      prompt: "Bài toán quản lý điểm của trường có phần mềm ứng dụng và CSDL lưu điểm học sinh.\na) Nêu tính độc lập dữ liệu là gì.\nb) Nêu một bất lợi khi phần mềm phụ thuộc chặt chẽ vào cách tổ chức hoặc lưu trữ dữ liệu.\nc) Nêu một lợi ích của tính độc lập dữ liệu khi nhà trường thay đổi cách lưu trữ điểm.\nd) Cho một ví dụ cụ thể về thay đổi cách lưu trữ dữ liệu điểm mà không phải sửa các mô-đun phần mềm ứng dụng.",
      answers: [
        "a) Tính độc lập dữ liệu là khả năng thay đổi cách tổ chức hoặc lưu trữ dữ liệu mà ít hoặc không phải sửa các mô-đun phần mềm ứng dụng.",
        "b) Khi phần mềm phụ thuộc chặt vào cấu trúc lưu trữ, mỗi lần đổi cấu trúc phải sửa mã nguồn; việc bảo trì tốn thời gian, dễ phát sinh lỗi.",
        "c) Nhà trường có thể đổi cách lưu điểm hoặc bổ sung trường dữ liệu mà các chức năng nhập, xem và thống kê điểm vẫn hoạt động, giảm công sức sửa phần mềm.",
        "d) Ví dụ: chuyển dữ liệu điểm từ các tệp riêng sang các bảng trong hệ QTCSDL, giữ giao diện và chức năng ứng dụng truy cập dữ liệu qua hệ QTCSDL."
      ]
    },
    {
      id: "TL-12", grade: "11", lesson: "12",
      title: "Vai trò hệ QTCSDL, ràng buộc, phân quyền & sao lưu",
      prompt: "Một trường THPT chuyển từ quản lý hồ sơ bằng giấy và các tệp Excel riêng lẻ sang hệ CSDL tập trung.\na) Nêu một vai trò của hệ QTCSDL trong hệ thống mới.\nb) Nêu một ràng buộc toàn vẹn phù hợp cho dữ liệu học sinh.\nc) Nêu một quy tắc phân quyền phù hợp để bảo vệ điểm và hồ sơ học sinh.\nd) Nêu một biện pháp sao lưu hoặc phục hồi dữ liệu khi hệ thống gặp sự cố.",
      answers: [
        "a) Hệ QTCSDL giúp tạo lập, cập nhật, lưu trữ, tìm kiếm dữ liệu; kiểm soát truy cập đồng thời, bảo mật và hỗ trợ sao lưu/phục hồi.",
        "b) Ví dụ: MaHS không được để trống và phải duy nhất; NgaySinh phải là ngày hợp lệ; điểm nằm trong khoảng quy định (0 đến 10).",
        "c) Chỉ giáo viên bộ môn được nhập/sửa điểm môn mình phụ trách; học sinh chỉ được xem điểm của mình; quyền quản trị cấp cho người có nhiệm vụ.",
        "d) Sao lưu định kỳ sang thiết bị/vị trí riêng; khi có sự cố, khôi phục CSDL từ bản sao lưu phù hợp."
      ]
    },
    {
      id: "TL-13", grade: "11", lesson: "13",
      title: "Thiết kế CSDL quan hệ mượn thiết bị",
      prompt: "Phòng thiết bị của trường quản lý việc mượn thiết bị bằng CSDL quan hệ gồm các bảng:\nTHIETBI(MaTB, TenTB, TinhTrang); GIAOVIEN(MaGV, HoTen, ToChuyenMon); MUONTRA(MaPhieu, MaGV, MaTB, NgayMuon).\na) Chọn khóa chính phù hợp cho bảng THIETBI.\nb) Xác định loại khóa của MaTB trong bảng MUONTRA và cho biết trường này tham chiếu đến bảng nào.\nc) Nếu gộp cả ba bảng thành một bảng, thông tin giáo viên bị lặp lại nhiều lần. Hiện tượng đó gọi là gì?\nd) Chọn kiểu dữ liệu phù hợp cho MaTB có dạng 'TB001' và cho NgayMuon.",
      answers: [
        "a) MaTB là khóa chính phù hợp của bảng THIETBI.",
        "b) MaTB trong MUONTRA là khóa ngoại, tham chiếu đến THIETBI(MaTB).",
        "c) Đó là hiện tượng dư thừa dữ liệu (lặp lại thông tin giáo viên).",
        "d) MaTB dạng 'TB001': kiểu chuỗi (CHAR/VARCHAR); NgayMuon: kiểu DATE."
      ]
    },
    {
      id: "TL-14", grade: "11", lesson: "14",
      title: "Viết câu lệnh SQL & phân quyền",
      prompt: "CSDL quản lý học sinh có các bảng HocSinh(MaHS, HoTen, MaLop) và Diem(MaHS, MaMon, HocKy, Diem). MaHS là khóa chính của HocSinh; trong Diem, bộ (MaHS, MaMon, HocKy) là khóa chính và MaHS là khóa ngoại. Bản ghi cần sửa: HS010, môn TOAN, học kỳ 1, điểm 6.0.\na) Viết lệnh SQL thêm học sinh Lê Văn An, mã HS011, lớp 11A1.\nb) Viết lệnh SQL cập nhật điểm của HS010 ở môn TOAN, học kỳ 1 thành 9.5.\nc) Viết lệnh SQL lấy mã học sinh và điểm của những học sinh có điểm môn TOAN, học kỳ 1 lớn hơn 8.0.\nd) Nêu lệnh hoặc cách phân quyền để user_loptruong được xem bảng Diem nhưng không được cập nhật bảng này.",
      answers: [
        "a) INSERT INTO HocSinh (MaHS, HoTen, MaLop) VALUES ('HS011', 'Lê Văn An', '11A1');",
        "b) UPDATE Diem SET Diem = 9.5 WHERE MaHS = 'HS010' AND MaMon = 'TOAN' AND HocKy = 1;",
        "c) SELECT MaHS, Diem FROM Diem WHERE MaMon = 'TOAN' AND HocKy = 1 AND Diem > 8.0;",
        "d) GRANT SELECT ON Diem TO user_loptruong; (Không cấp quyền UPDATE; nếu đã cấp thì thu hồi bằng REVOKE UPDATE ON Diem FROM user_loptruong;)."
      ]
    },
    {
      id: "TL-15", grade: "11", lesson: "15",
      title: "Ứng phó sự cố & kiểm tra nhật ký CSDL",
      prompt: "Website âm nhạc phát hiện một bản ghi bị xóa nhầm; hệ thống có phân quyền người dùng và lưu nhật ký hoạt động.\na) Nêu một thông tin trong nhật ký giúp xác định tài khoản đã xóa bản ghi.\nb) Nêu một hành động tức thời để hạn chế tài khoản tiếp tục gây thay đổi không được phép.\nc) Nêu một thao tác hoặc thời điểm trong nhật ký có thể dùng để tìm hiểu sự cố.\nd) Nêu một biện pháp khôi phục bản ghi đã xóa theo kế hoạch ứng phó sự cố.",
      answers: [
        "a) Tên tài khoản thực hiện thao tác, thời điểm, bản ghi bị tác động hoặc thao tác xóa (DELETE) được ghi nhận trong nhật ký.",
        "b) Tạm khóa tài khoản hoặc thu hồi/hạn chế quyền cập nhật của tài khoản liên quan trong khi xác minh sự cố.",
        "c) Kiểm tra nhật ký ở thời điểm bản ghi bị xóa, xác định tài khoản và thao tác; đối chiếu với các hoạt động ngay trước/sau đó.",
        "d) Khôi phục bản ghi từ bản sao lưu hoặc bản sao phù hợp theo quy trình; kiểm tra lại dữ liệu sau khi khôi phục."
      ]
    },

    // ==================== TIN HỌC 10 ====================
    {
      id: "TL-08", grade: "10", lesson: "08",
      title: "Vai trò, lợi ích và thách thức của Internet",
      prompt: "Em hãy trình bày vai trò và lợi ích chính của mạng máy tính (Internet) đối với đời sống con người trong xã hội hiện đại, đồng thời nêu rõ một số thách thức đi kèm.",
      answers: [
        "• Kết nối và giao tiếp: Phá vỡ rào cản địa lí, trao đổi thông tin tức thời (email, mạng xã hội, hội nghị truyền hình).",
        "• Kho tri thức và học tập: Truy cập kho tri thức khổng lồ (web, CSDL, tài liệu trực tuyến), hỗ trợ tự học và nghiên cứu.",
        "• Kinh tế và dịch vụ: Thương mại điện tử, ngân hàng trực tuyến, đặt vé, khám chữa bệnh từ xa nhanh chóng, tiết kiệm.",
        "• Thách thức đi kèm: Nguy cơ lộ thông tin cá nhân, mã độc, lừa đảo trực tuyến, tin giả và nghiện mạng xã hội."
      ]
    },
    {
      id: "TL-09", grade: "10", lesson: "09",
      title: "An toàn trên không gian mạng cho học sinh",
      prompt: "Em hãy phân tích hai rủi ro bảo mật phổ biến nhất mà học sinh có thể gặp phải khi sử dụng Internet. Từ đó, đề xuất 4 biện pháp cụ thể mà học sinh nên áp dụng để tự bảo vệ bản thân và thông tin cá nhân trên môi trường mạng.",
      answers: [
        "• Hai rủi ro phổ biến: (1) Lừa đảo trực tuyến (Phishing) qua email/tin nhắn giả mạo đánh cắp tài khoản; (2) Nhiễm mã độc, virus khi tải tệp/phần mềm từ nguồn không chính thống.",
        "• Biện pháp 1 - Quản lý mật khẩu: Đặt mật khẩu mạnh (chữ hoa, thường, số, ký tự đặc biệt), không dùng ngày sinh/tên và đổi định kỳ.",
        "• Biện pháp 2 - Xác thực đa yếu tố: Bật bảo mật 2 lớp (2FA) cho tài khoản mạng xã hội, email, học tập.",
        "• Biện pháp 3 - Cẩn trọng chia sẻ: Hạn chế đăng thông tin nhạy cảm (địa chỉ, SĐT, CCCD); kiểm soát quyền riêng tư.",
        "• Biện pháp 4 - Phần mềm an toàn: Dùng phần mềm diệt virus, chỉ tải ứng dụng từ kho chính thức, không bấm link lạ."
      ]
    },
    {
      id: "TL-16", grade: "10", lesson: "16",
      title: "Các chế độ làm việc trong Python",
      prompt: "Một lập trình viên mới, Linh, đang bối rối không biết khi nào thì nên sử dụng hai chế độ làm việc của môi trường lập trình Python (Chế độ gõ lệnh trực tiếp và Chế độ soạn thảo).\nHãy giải thích sự khác biệt chính về chức năng và trường hợp sử dụng điển hình của hai chế độ này.",
      answers: [
        "• Chế độ gõ lệnh trực tiếp (Interactive Mode): Nhập từng lệnh tại dấu nhắc >>> và thực thi ngay sau khi nhấn Enter. Thích hợp thử nghiệm nhanh câu lệnh ngắn, tính toán đơn giản, kiểm tra cú pháp.",
        "• Chế độ soạn thảo (Script Mode): Viết chương trình hoàn chỉnh nhiều dòng trong tệp (.py), dễ lưu trữ, chỉnh sửa và chạy lại toàn bộ. Thích hợp bài toán lớn, phức tạp, cần tái sử dụng.",
        "• Lời khuyên: Dùng gõ lệnh trực tiếp khi thử nhanh biểu thức đơn lẻ; dùng soạn thảo khi viết bài tập lập trình hoàn chỉnh để lưu bài."
      ]
    },
    {
      id: "TL-17", grade: "10", lesson: "17",
      title: "Xử lý biến, kiểu dữ liệu, toán tử & từ khóa",
      prompt: "Xét đoạn mã sau:\nx = 12\ny = 5\nz = x // y + x % y\nname = \"TinHọc\"\nclass = \"10A1\"\nTrả lời các câu hỏi:\n1. Kiểu dữ liệu của biến z là gì? Vì sao?\n2. Giá trị của z bằng bao nhiêu?\n3. Dòng lệnh class = \"10A1\" có hợp lệ không? Nếu không, lỗi gì và vì sao?\n4. Câu lệnh name = \"TinHọc\" là lệnh gì và có tác dụng gì?",
      answers: [
        "1. Kiểu dữ liệu của z là số nguyên (int), vì x, y là số nguyên và toán tử //, % trên số nguyên trả về số nguyên.",
        "2. Giá trị của z: 12 // 5 = 2; 12 % 5 = 2 -> z = 2 + 2 = 4.",
        "3. Dòng class = \"10A1\" KHÔNG hợp lệ -> lỗi cú pháp (SyntaxError) vì 'class' là từ khóa (keyword) của Python, không được dùng làm tên biến.",
        "4. name = \"TinHọc\" là lệnh gán. Tác dụng: khởi tạo biến name, gán xâu kí tự \"TinHọc\" (kiểu str) và lưu vào bộ nhớ."
      ]
    },
    {
      id: "TL-18", grade: "10", lesson: "18",
      title: "Nhập xuất dữ liệu & tính chu vi hình tròn",
      prompt: "Viết các câu lệnh Python cho bài toán: 'Nhập vào một số thực là bán kính r của hình tròn từ bàn phím, sau đó tính và in ra chu vi (C = 2 × 3.14 × r)'.\n1. Viết câu lệnh nhập biến r và ép kiểu sang số thực.\n2. Nếu người dùng nhập số 5 nhưng quên ép kiểu (chỉ dùng input()), biến r mang giá trị gì và thuộc kiểu nào?\n3. Viết câu lệnh tính chu vi và gán vào biến chu_vi.\n4. Viết câu lệnh in kết quả theo mẫu: Chu vi hinh tron la: <giá trị>",
      answers: [
        '1. r = float(input("Nhập bán kính: ")) (hoặc r = float(input()))',
        "2. Nếu quên ép kiểu, r mang giá trị xâu kí tự '5' (\"5\") và thuộc kiểu str, vì input() mặc định luôn trả về xâu kí tự.",
        "3. chu_vi = 2 * 3.14 * r",
        '4. print("Chu vi hinh tron la:", chu_vi)'
      ]
    }
  ]
};
