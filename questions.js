const QUESTIONS=[
  {
    "id": 1,
    "section": "TH-01",
    "topic": "lsb_release -a",
    "question": "Ubuntu đang chạy bản phân phối và phiên bản nào? Chọn lệnh hiển thị thông tin đó.",
    "options": [
      "apt show tree",
      "lsb_release -a",
      "uname -r",
      "apt upgrade -y"
    ],
    "answer": 1,
    "explanation": "lsb_release -a: Ubuntu đang chạy bản phân phối và phiên bản nào? Chọn lệnh hiển thị thông tin đó."
  },
  {
    "id": 2,
    "section": "TH-01",
    "topic": "uname -r",
    "question": "Muốn biết phiên bản nhân Linux hiện tại, dùng lệnh nào?",
    "options": [
      "apt list --upgradable",
      "apt policy tree",
      "uname -r",
      "ping -c 4 google.com"
    ],
    "answer": 2,
    "explanation": "uname -r: biết phiên bản nhân Linux hiện tại, dùng lệnh nào."
  },
  {
    "id": 3,
    "section": "TH-01",
    "topic": "ping -c 4 google.com",
    "question": "Muốn gửi đúng 4 gói ping tới google.com để thử kết nối, dùng lệnh nào?",
    "options": [
      "apt update",
      "apt search tree",
      "apt install -y tree",
      "ping -c 4 google.com"
    ],
    "answer": 3,
    "explanation": "ping -c 4 google.com: gửi đúng 4 gói ping tới google.com để thử kết nối, dùng lệnh nào."
  },
  {
    "id": 4,
    "section": "TH-01",
    "topic": "apt update",
    "question": "Muốn cập nhật danh sách gói phần mềm từ kho APT, dùng lệnh nào?",
    "options": [
      "apt update",
      "apt upgrade -y",
      "apt show tree",
      "apt remove tree"
    ],
    "answer": 0,
    "explanation": "apt update: cập nhật danh sách gói phần mềm từ kho APT, dùng lệnh nào."
  },
  {
    "id": 5,
    "section": "TH-01",
    "topic": "apt upgrade -y",
    "question": "Muốn nâng cấp các gói đã cài và tự động trả lời đồng ý, dùng lệnh nào?",
    "options": [
      "apt purge tree",
      "apt upgrade -y",
      "apt list --upgradable",
      "apt policy tree"
    ],
    "answer": 1,
    "explanation": "apt upgrade -y: nâng cấp các gói đã cài và tự động trả lời đồng ý, dùng lệnh nào."
  },
  {
    "id": 6,
    "section": "TH-01",
    "topic": "apt list --upgradable",
    "question": "Muốn xem các gói APT có bản cập nhật mới, dùng lệnh nào?",
    "options": [
      "apt install -y tree",
      "apt list --installed",
      "apt list --upgradable",
      "apt search tree"
    ],
    "answer": 2,
    "explanation": "apt list --upgradable: xem các gói APT có bản cập nhật mới, dùng lệnh nào."
  },
  {
    "id": 7,
    "section": "TH-01",
    "topic": "apt search tree",
    "question": "Muốn tìm gói có từ khóa tree trong kho APT, dùng lệnh nào?",
    "options": [
      "apt show tree",
      "apt remove tree",
      "dpkg -l",
      "apt search tree"
    ],
    "answer": 3,
    "explanation": "apt search tree: tìm gói có từ khóa tree trong kho APT, dùng lệnh nào."
  },
  {
    "id": 8,
    "section": "TH-01",
    "topic": "apt show tree",
    "question": "Muốn xem mô tả và phụ thuộc của gói tree, dùng lệnh nào?",
    "options": [
      "apt show tree",
      "apt policy tree",
      "apt purge tree",
      "dpkg -L tree"
    ],
    "answer": 0,
    "explanation": "apt show tree: xem mô tả và phụ thuộc của gói tree, dùng lệnh nào."
  },
  {
    "id": 9,
    "section": "TH-01",
    "topic": "apt policy tree",
    "question": "Muốn xem phiên bản đã cài, phiên bản ứng viên và nguồn của gói tree, dùng lệnh nào?",
    "options": [
      "dpkg -S /usr/bin/tree",
      "apt policy tree",
      "apt install -y tree",
      "apt list --installed"
    ],
    "answer": 1,
    "explanation": "apt policy tree: xem phiên bản đã cài, phiên bản ứng viên và nguồn của gói tree, dùng lệnh nào."
  },
  {
    "id": 10,
    "section": "TH-01",
    "topic": "apt install -y tree",
    "question": "Muốn cài gói tree và tự động xác nhận, dùng lệnh nào?",
    "options": [
      "dpkg -l",
      "which tree",
      "apt install -y tree",
      "apt remove tree"
    ],
    "answer": 2,
    "explanation": "apt install -y tree: cài gói tree và tự động xác nhận, dùng lệnh nào."
  },
  {
    "id": 11,
    "section": "TH-01",
    "topic": "apt remove tree",
    "question": "Muốn gỡ gói tree nhưng thông thường giữ lại tệp cấu hình hệ thống, dùng lệnh nào?",
    "options": [
      "apt purge tree",
      "dpkg -L tree",
      "whereis tree",
      "apt remove tree"
    ],
    "answer": 3,
    "explanation": "apt remove tree: gỡ gói tree nhưng thông thường giữ lại tệp cấu hình hệ thống, dùng lệnh nào."
  },
  {
    "id": 12,
    "section": "TH-01",
    "topic": "apt purge tree",
    "question": "Muốn gỡ gói tree cùng các tệp cấu hình hệ thống do gói quản lý, dùng lệnh nào?",
    "options": [
      "apt purge tree",
      "apt list --installed",
      "dpkg -S /usr/bin/tree",
      "lsb_release -a"
    ],
    "answer": 0,
    "explanation": "apt purge tree: gỡ gói tree cùng các tệp cấu hình hệ thống do gói quản lý, dùng lệnh nào."
  },
  {
    "id": 13,
    "section": "TH-01",
    "topic": "apt list --installed",
    "question": "Muốn liệt kê các gói APT đã cài, dùng lệnh nào?",
    "options": [
      "uname -r",
      "apt list --installed",
      "dpkg -l",
      "which tree"
    ],
    "answer": 1,
    "explanation": "apt list --installed: liệt kê các gói APT đã cài, dùng lệnh nào."
  },
  {
    "id": 14,
    "section": "TH-01",
    "topic": "dpkg -l",
    "question": "Muốn xem danh sách gói Debian cùng trạng thái cài đặt bằng dpkg, dùng lệnh nào?",
    "options": [
      "whereis tree",
      "ping -c 4 google.com",
      "dpkg -l",
      "dpkg -L tree"
    ],
    "answer": 2,
    "explanation": "dpkg -l: xem danh sách gói Debian cùng trạng thái cài đặt bằng dpkg, dùng lệnh nào."
  },
  {
    "id": 15,
    "section": "TH-01",
    "topic": "dpkg -L tree",
    "question": "Muốn liệt kê các tệp được gói tree cài vào hệ thống, dùng lệnh nào?",
    "options": [
      "dpkg -S /usr/bin/tree",
      "lsb_release -a",
      "apt update",
      "dpkg -L tree"
    ],
    "answer": 3,
    "explanation": "dpkg -L tree: liệt kê các tệp được gói tree cài vào hệ thống, dùng lệnh nào."
  },
  {
    "id": 16,
    "section": "TH-01",
    "topic": "dpkg -S /usr/bin/tree",
    "question": "Muốn tìm gói Debian sở hữu tệp /usr/bin/tree, dùng lệnh nào?",
    "options": [
      "dpkg -S /usr/bin/tree",
      "which tree",
      "uname -r",
      "apt upgrade -y"
    ],
    "answer": 0,
    "explanation": "dpkg -S /usr/bin/tree: tìm gói Debian sở hữu tệp /usr/bin/tree, dùng lệnh nào."
  },
  {
    "id": 17,
    "section": "TH-01",
    "topic": "which tree",
    "question": "Muốn tìm đường dẫn chương trình tree dựa trên biến PATH, dùng lệnh nào?",
    "options": [
      "apt list --upgradable",
      "which tree",
      "whereis tree",
      "ping -c 4 google.com"
    ],
    "answer": 1,
    "explanation": "which tree: tìm đường dẫn chương trình tree dựa trên biến PATH, dùng lệnh nào."
  },
  {
    "id": 18,
    "section": "TH-01",
    "topic": "whereis tree",
    "question": "Muốn tìm vị trí chương trình, mã nguồn hoặc trang hướng dẫn của tree, dùng lệnh nào?",
    "options": [
      "apt update",
      "apt search tree",
      "whereis tree",
      "lsb_release -a"
    ],
    "answer": 2,
    "explanation": "whereis tree: tìm vị trí chương trình, mã nguồn hoặc trang hướng dẫn của tree, dùng lệnh nào."
  },
  {
    "id": 19,
    "section": "TH-01",
    "topic": "snap list",
    "question": "Muốn liệt kê các ứng dụng Snap đã cài, dùng lệnh nào?",
    "options": [
      "apt clean",
      "hello-world",
      "snap install hello-world",
      "snap list"
    ],
    "answer": 3,
    "explanation": "snap list: liệt kê các ứng dụng Snap đã cài, dùng lệnh nào."
  },
  {
    "id": 20,
    "section": "TH-01",
    "topic": "snap install hello-world",
    "question": "Muốn cài ứng dụng Snap có tên hello-world, dùng lệnh nào?",
    "options": [
      "snap install hello-world",
      "htop",
      "head -n 5 app.log",
      "apt autoremove"
    ],
    "answer": 0,
    "explanation": "snap install hello-world: cài ứng dụng Snap có tên hello-world, dùng lệnh nào."
  },
  {
    "id": 21,
    "section": "TH-01",
    "topic": "apt autoremove",
    "question": "Muốn xóa các gói phụ thuộc tự động cài mà không còn cần thiết, dùng lệnh nào?",
    "options": [
      "apt clean",
      "apt autoremove",
      "tree",
      "grep -E 'a|B' app.log"
    ],
    "answer": 1,
    "explanation": "apt autoremove: xóa các gói phụ thuộc tự động cài mà không còn cần thiết, dùng lệnh nào."
  },
  {
    "id": 22,
    "section": "TH-01",
    "topic": "apt clean",
    "question": "Muốn xóa bộ nhớ đệm các tệp gói .deb đã tải, dùng lệnh nào?",
    "options": [
      "snap list",
      "htop",
      "apt clean",
      "hello-world"
    ],
    "answer": 2,
    "explanation": "apt clean: xóa bộ nhớ đệm các tệp gói .deb đã tải, dùng lệnh nào."
  },
  {
    "id": 23,
    "section": "TH-01",
    "topic": "htop",
    "question": "Muốn xem và quản lý tiến trình trong giao diện tương tác trên terminal, dùng lệnh nào?",
    "options": [
      "head -n 5 app.log",
      "snap install hello-world",
      "tree",
      "htop"
    ],
    "answer": 3,
    "explanation": "htop: xem và quản lý tiến trình trong giao diện tương tác trên terminal, dùng lệnh nào."
  },
  {
    "id": 24,
    "section": "TH-01",
    "topic": "tree",
    "question": "Muốn hiển thị cấu trúc thư mục dưới dạng cây, dùng lệnh nào?",
    "options": [
      "tree",
      "grep -E 'a|B' app.log",
      "apt autoremove",
      "hello-world"
    ],
    "answer": 0,
    "explanation": "tree: hiển thị cấu trúc thư mục dưới dạng cây, dùng lệnh nào."
  },
  {
    "id": 25,
    "section": "TH-01",
    "topic": "hello-world",
    "question": "Trong ví dụ Snap của bài thực hành, gói nào được dùng để minh họa ứng dụng đơn giản?",
    "options": [
      "head -n 5 app.log",
      "hello-world",
      "snap list",
      "apt clean"
    ],
    "answer": 1,
    "explanation": "hello-world: Trong ví dụ Snap của bài thực hành, gói nào được dùng để minh họa ứng dụng đơn giản."
  },
  {
    "id": 26,
    "section": "TH-01",
    "topic": "head -n 5 app.log",
    "question": "Muốn xem 5 dòng đầu của tệp app.log, dùng lệnh nào?",
    "options": [
      "htop",
      "grep -E 'a|B' app.log",
      "head -n 5 app.log",
      "snap install hello-world"
    ],
    "answer": 2,
    "explanation": "head -n 5 app.log: xem 5 dòng đầu của tệp app.log, dùng lệnh nào."
  },
  {
    "id": 27,
    "section": "TH-01",
    "topic": "grep -E 'a|B' app.log",
    "question": "Muốn tìm dòng chứa chữ a hoặc B trong app.log bằng biểu thức chính quy mở rộng, dùng lệnh nào?",
    "options": [
      "apt autoremove",
      "tree",
      "snap list",
      "grep -E 'a|B' app.log"
    ],
    "answer": 3,
    "explanation": "grep -E 'a|B' app.log: tìm dòng chứa chữ a hoặc B trong app.log bằng biểu thức chính quy mở rộng, dùng lệnh nào."
  },
  {
    "id": 28,
    "section": "TH-01",
    "topic": "dpkg -l: ii",
    "question": "Trong kết quả dpkg -l, trạng thái ii có nghĩa là gì?",
    "options": [
      "dpkg -l: ii",
      "Gói đã gỡ nhưng còn tệp cấu hình",
      "Gói chưa từng được cài",
      "Gói đang bị giữ phiên bản"
    ],
    "answer": 0,
    "explanation": "dpkg -l: ii: Trong kết quả dpkg -l, trạng thái ii có nghĩa là gì."
  },
  {
    "id": 29,
    "section": "TH-01",
    "topic": "dpkg -l: rc",
    "question": "Trong kết quả dpkg -l, trạng thái rc có nghĩa là gì?",
    "options": [
      "Gói bị khóa",
      "dpkg -l: rc",
      "Gói đang chạy",
      "Gói được cài đầy đủ"
    ],
    "answer": 1,
    "explanation": "dpkg -l: rc: Trong kết quả dpkg -l, trạng thái rc có nghĩa là gì."
  },
  {
    "id": 30,
    "section": "TH-01",
    "topic": "apt policy: Installed",
    "question": "Trong kết quả apt policy, mục Installed cho biết điều gì?",
    "options": [
      "Ngày cài đặt",
      "Tên kho lưu trữ",
      "apt policy: Installed",
      "Phiên bản mới nhất trên Internet"
    ],
    "answer": 2,
    "explanation": "apt policy: Installed: Trong kết quả apt policy, mục Installed cho biết điều gì."
  },
  {
    "id": 31,
    "section": "TH-01",
    "topic": "apt policy: Candidate",
    "question": "Trong kết quả apt policy, mục Candidate cho biết điều gì?",
    "options": [
      "Phiên bản nhân Linux",
      "Tên người cài",
      "Dung lượng đĩa còn trống",
      "apt policy: Candidate"
    ],
    "answer": 3,
    "explanation": "apt policy: Candidate: Trong kết quả apt policy, mục Candidate cho biết điều gì."
  },
  {
    "id": 32,
    "section": "TH-01",
    "topic": "sudo",
    "question": "Muốn chạy lệnh với quyền quản trị được cấp theo chính sách sudo, dùng công cụ nào?",
    "options": [
      "sudo",
      "apt policy: Candidate",
      "grep -E",
      "apt search"
    ],
    "answer": 0,
    "explanation": "sudo: chạy lệnh với quyền quản trị được cấp theo chính sách sudo, dùng công cụ nào."
  },
  {
    "id": 33,
    "section": "TH-01",
    "topic": "apt update vs upgrade",
    "question": "Phát biểu nào phân biệt đúng apt update và apt upgrade?",
    "options": [
      "Hai lệnh có tác dụng hoàn toàn giống nhau",
      "apt update vs upgrade",
      "update xóa gói; upgrade chỉ tìm kiếm",
      "update nâng cấp nhân; upgrade chỉ đổi kho"
    ],
    "answer": 1,
    "explanation": "apt update vs upgrade: Phát biểu nào phân biệt đúng apt update và apt upgrade."
  },
  {
    "id": 34,
    "section": "TH-01",
    "topic": "apt remove vs purge",
    "question": "Phát biểu nào phân biệt đúng apt remove và apt purge?",
    "options": [
      "remove chỉ xem gói; purge cài gói",
      "Hai lệnh luôn xóa mọi dữ liệu cá nhân",
      "apt remove vs purge",
      "remove xóa cả thư mục home; purge chỉ dọn cache"
    ],
    "answer": 2,
    "explanation": "apt remove vs purge: Phát biểu nào phân biệt đúng apt remove và apt purge."
  },
  {
    "id": 35,
    "section": "TH-01",
    "topic": "grep -E",
    "question": "Tùy chọn nào của grep cho phép sử dụng biểu thức chính quy mở rộng?",
    "options": [
      "apt remove vs purge",
      "apt search",
      "dpkg",
      "grep -E"
    ],
    "answer": 3,
    "explanation": "grep -E: Tùy chọn nào của grep cho phép sử dụng biểu thức chính quy mở rộng."
  },
  {
    "id": 36,
    "section": "TH-01",
    "topic": "head -n",
    "question": "Tùy chọn nào của head giới hạn số dòng đầu cần hiển thị?",
    "options": [
      "head -n",
      "grep -E",
      "apt show",
      "apt"
    ],
    "answer": 0,
    "explanation": "head -n: Tùy chọn nào của head giới hạn số dòng đầu cần hiển thị."
  },
  {
    "id": 37,
    "section": "TH-01",
    "topic": "apt policy",
    "question": "Muốn kiểm tra độ ưu tiên và nguồn phiên bản các gói APT, dùng lệnh nào?",
    "options": [
      "dpkg -l: ii",
      "apt policy",
      "head -n",
      "snap"
    ],
    "answer": 1,
    "explanation": "apt policy: kiểm tra độ ưu tiên và nguồn phiên bản các gói APT, dùng lệnh nào."
  },
  {
    "id": 38,
    "section": "TH-01",
    "topic": "apt search",
    "question": "Muốn tìm kiếm tên hoặc mô tả gói phần mềm trong kho APT, dùng lệnh nào?",
    "options": [
      "dpkg",
      "dpkg -l: rc",
      "apt search",
      "apt policy"
    ],
    "answer": 2,
    "explanation": "apt search: tìm kiếm tên hoặc mô tả gói phần mềm trong kho APT, dùng lệnh nào."
  },
  {
    "id": 39,
    "section": "TH-01",
    "topic": "apt show",
    "question": "Muốn xem thông tin mô tả chi tiết của một gói APT, dùng lệnh nào?",
    "options": [
      "apt search",
      "apt",
      "apt policy: Installed",
      "apt show"
    ],
    "answer": 3,
    "explanation": "apt show: xem thông tin mô tả chi tiết của một gói APT, dùng lệnh nào."
  },
  {
    "id": 40,
    "section": "TH-01",
    "topic": "snap",
    "question": "Hệ thống đóng gói ứng dụng độc lập thường dùng trên Ubuntu có tên gì?",
    "options": [
      "snap",
      "apt show",
      "dpkg -l: ii",
      "apt policy: Candidate"
    ],
    "answer": 0,
    "explanation": "snap: Hệ thống đóng gói ứng dụng độc lập thường dùng trên Ubuntu có tên gì."
  },
  {
    "id": 41,
    "section": "TH-01",
    "topic": "dpkg",
    "question": "Công cụ cấp thấp dùng quản lý các gói .deb có tên gì?",
    "options": [
      "sudo",
      "dpkg",
      "snap",
      "dpkg -l: rc"
    ],
    "answer": 1,
    "explanation": "dpkg: Công cụ cấp thấp dùng quản lý các gói .deb có tên gì."
  },
  {
    "id": 42,
    "section": "TH-01",
    "topic": "apt",
    "question": "Trình quản lý gói cấp cao phổ biến trên Ubuntu có tên gì?",
    "options": [
      "apt policy: Installed",
      "apt update vs upgrade",
      "apt",
      "dpkg"
    ],
    "answer": 2,
    "explanation": "apt: Trình quản lý gói cấp cao phổ biến trên Ubuntu có tên gì."
  },
  {
    "id": 43,
    "section": "TH-02",
    "topic": "pwd",
    "question": "Muốn in đường dẫn tuyệt đối của thư mục đang làm việc, dùng lệnh nào?",
    "options": [
      "ls -l",
      "touch intro.txt",
      "rm a.txt",
      "pwd"
    ],
    "answer": 3,
    "explanation": "pwd: in đường dẫn tuyệt đối của thư mục đang làm việc, dùng lệnh nào."
  },
  {
    "id": 44,
    "section": "TH-02",
    "topic": "cd ~",
    "question": "Muốn chuyển về thư mục home của người dùng hiện tại, dùng lệnh nào?",
    "options": [
      "cd ~",
      "ls -la",
      "cp a.txt b.txt",
      "echo hello"
    ],
    "answer": 0,
    "explanation": "cd ~: chuyển về thư mục home của người dùng hiện tại, dùng lệnh nào."
  },
  {
    "id": 45,
    "section": "TH-02",
    "topic": "cd ..",
    "question": "Muốn chuyển lên thư mục cha của thư mục hiện tại, dùng lệnh nào?",
    "options": [
      "printf 'a\\nb\\n'",
      "cd ..",
      "mkdir -p a/b",
      "mv a.txt b.txt"
    ],
    "answer": 1,
    "explanation": "cd ..: chuyển lên thư mục cha của thư mục hiện tại, dùng lệnh nào."
  },
  {
    "id": 46,
    "section": "TH-02",
    "topic": "ls",
    "question": "Muốn liệt kê tên tệp và thư mục không bao gồm mục ẩn mặc định, dùng lệnh nào?",
    "options": [
      "rm a.txt",
      "date",
      "ls",
      "touch intro.txt"
    ],
    "answer": 2,
    "explanation": "ls: liệt kê tên tệp và thư mục không bao gồm mục ẩn mặc định, dùng lệnh nào."
  },
  {
    "id": 47,
    "section": "TH-02",
    "topic": "ls -l",
    "question": "Muốn liệt kê tệp với quyền, chủ sở hữu và kích thước, dùng lệnh nào?",
    "options": [
      "cp a.txt b.txt",
      "echo hello",
      "pwd",
      "ls -l"
    ],
    "answer": 3,
    "explanation": "ls -l: liệt kê tệp với quyền, chủ sở hữu và kích thước, dùng lệnh nào."
  },
  {
    "id": 48,
    "section": "TH-02",
    "topic": "ls -la",
    "question": "Muốn liệt kê chi tiết cả các tệp ẩn, dùng lệnh nào?",
    "options": [
      "ls -la",
      "mv a.txt b.txt",
      "printf 'a\\nb\\n'",
      "cd ~"
    ],
    "answer": 0,
    "explanation": "ls -la: liệt kê chi tiết cả các tệp ẩn, dùng lệnh nào."
  },
  {
    "id": 49,
    "section": "TH-02",
    "topic": "mkdir -p a/b",
    "question": "Muốn tạo thư mục a/b kể cả khi thư mục a chưa tồn tại, dùng lệnh nào?",
    "options": [
      "cd ..",
      "mkdir -p a/b",
      "rm a.txt",
      "date"
    ],
    "answer": 1,
    "explanation": "mkdir -p a/b: tạo thư mục a/b kể cả khi thư mục a chưa tồn tại, dùng lệnh nào."
  },
  {
    "id": 50,
    "section": "TH-02",
    "topic": "touch intro.txt",
    "question": "Muốn tạo tệp intro.txt nếu chưa có hoặc cập nhật thời gian sửa đổi, dùng lệnh nào?",
    "options": [
      "pwd",
      "ls",
      "touch intro.txt",
      "echo hello"
    ],
    "answer": 2,
    "explanation": "touch intro.txt: tạo tệp intro.txt nếu chưa có hoặc cập nhật thời gian sửa đổi, dùng lệnh nào."
  },
  {
    "id": 51,
    "section": "TH-02",
    "topic": "cp a.txt b.txt",
    "question": "Muốn sao chép nội dung a.txt sang b.txt, dùng lệnh nào?",
    "options": [
      "printf 'a\\nb\\n'",
      "cd ~",
      "ls -l",
      "cp a.txt b.txt"
    ],
    "answer": 3,
    "explanation": "cp a.txt b.txt: sao chép nội dung a.txt sang b.txt, dùng lệnh nào."
  },
  {
    "id": 52,
    "section": "TH-02",
    "topic": "mv a.txt b.txt",
    "question": "Muốn đổi tên a.txt thành b.txt hoặc di chuyển tệp, dùng lệnh nào?",
    "options": [
      "mv a.txt b.txt",
      "date",
      "cd ..",
      "ls -la"
    ],
    "answer": 0,
    "explanation": "mv a.txt b.txt: đổi tên a.txt thành b.txt hoặc di chuyển tệp, dùng lệnh nào."
  },
  {
    "id": 53,
    "section": "TH-02",
    "topic": "rm a.txt",
    "question": "Muốn xóa tệp a.txt, dùng lệnh nào?",
    "options": [
      "mkdir -p a/b",
      "rm a.txt",
      "pwd",
      "ls"
    ],
    "answer": 1,
    "explanation": "rm a.txt: xóa tệp a.txt, dùng lệnh nào."
  },
  {
    "id": 54,
    "section": "TH-02",
    "topic": "echo hello",
    "question": "Muốn in chuỗi hello ra đầu ra chuẩn, dùng lệnh nào?",
    "options": [
      "ls -l",
      "touch intro.txt",
      "echo hello",
      "cd ~"
    ],
    "answer": 2,
    "explanation": "echo hello: in chuỗi hello ra đầu ra chuẩn, dùng lệnh nào."
  },
  {
    "id": 55,
    "section": "TH-02",
    "topic": "printf 'a\\nb\\n'",
    "question": "Muốn in hai dòng a và b bằng chuỗi định dạng có ký tự xuống dòng, dùng lệnh nào?",
    "options": [
      "cd ..",
      "ls -la",
      "cp a.txt b.txt",
      "printf 'a\\nb\\n'"
    ],
    "answer": 3,
    "explanation": "printf 'a\\nb\\n': in hai dòng a và b bằng chuỗi định dạng có ký tự xuống dòng, dùng lệnh nào."
  },
  {
    "id": 56,
    "section": "TH-02",
    "topic": "date",
    "question": "Muốn xem ngày giờ hệ thống hiện tại, dùng lệnh nào?",
    "options": [
      "date",
      "ls",
      "mkdir -p a/b",
      "mv a.txt b.txt"
    ],
    "answer": 0,
    "explanation": "date: xem ngày giờ hệ thống hiện tại, dùng lệnh nào."
  },
  {
    "id": 57,
    "section": "TH-02",
    "topic": "cat intro.txt",
    "question": "Muốn in toàn bộ nội dung tệp intro.txt ra terminal, dùng lệnh nào?",
    "options": [
      "tail -n 5 app.log",
      "cat intro.txt",
      "echo hi >> a.txt",
      "grep error app.log"
    ],
    "answer": 1,
    "explanation": "cat intro.txt: in toàn bộ nội dung tệp intro.txt ra terminal, dùng lệnh nào."
  },
  {
    "id": 58,
    "section": "TH-02",
    "topic": "less intro.txt",
    "question": "Muốn xem nội dung intro.txt theo từng trang và cuộn lên xuống, dùng lệnh nào?",
    "options": [
      "cat intro.txt",
      "wc -l intro.txt",
      "less intro.txt",
      "cat a.txt "
    ],
    "answer": 2,
    "explanation": "less intro.txt: xem nội dung intro.txt theo từng trang và cuộn lên xuống, dùng lệnh nào."
  },
  {
    "id": 59,
    "section": "TH-02",
    "topic": "head -n 5 app.log",
    "question": "Muốn xem đúng 5 dòng đầu của app.log, dùng lệnh nào?",
    "options": [
      "echo hi ",
      "less intro.txt",
      "wc -w intro.txt",
      "head -n 5 app.log"
    ],
    "answer": 3,
    "explanation": "head -n 5 app.log: xem đúng 5 dòng đầu của app.log, dùng lệnh nào."
  },
  {
    "id": 60,
    "section": "TH-02",
    "topic": "tail -n 5 app.log",
    "question": "Muốn xem đúng 5 dòng cuối của app.log, dùng lệnh nào?",
    "options": [
      "tail -n 5 app.log",
      "grep error app.log",
      "head -n 5 app.log",
      "echo hi > a.txt"
    ],
    "answer": 0,
    "explanation": "tail -n 5 app.log: xem đúng 5 dòng cuối của app.log, dùng lệnh nào."
  },
  {
    "id": 61,
    "section": "TH-02",
    "topic": "wc -l intro.txt",
    "question": "Muốn đếm số ký tự xuống dòng trong intro.txt, dùng lệnh nào?",
    "options": [
      "echo hi >> a.txt",
      "wc -l intro.txt",
      "cat intro.txt",
      "tail -n 5 app.log"
    ],
    "answer": 1,
    "explanation": "wc -l intro.txt: đếm số ký tự xuống dòng trong intro.txt, dùng lệnh nào."
  },
  {
    "id": 62,
    "section": "TH-02",
    "topic": "wc -w intro.txt",
    "question": "Muốn đếm số từ trong intro.txt, dùng lệnh nào?",
    "options": [
      "wc -l intro.txt",
      "cat a.txt ",
      "wc -w intro.txt",
      "less intro.txt"
    ],
    "answer": 2,
    "explanation": "wc -w intro.txt: đếm số từ trong intro.txt, dùng lệnh nào."
  },
  {
    "id": 63,
    "section": "TH-02",
    "topic": "echo hi > a.txt",
    "question": "Muốn ghi chuỗi hi vào a.txt và ghi đè nội dung cũ, dùng lệnh nào?",
    "options": [
      "head -n 5 app.log",
      "wc -w intro.txt",
      "echo hi ",
      "echo hi > a.txt"
    ],
    "answer": 3,
    "explanation": "echo hi > a.txt: ghi chuỗi hi vào a.txt và ghi đè nội dung cũ, dùng lệnh nào."
  },
  {
    "id": 64,
    "section": "TH-02",
    "topic": "echo hi >> a.txt",
    "question": "Muốn nối thêm chuỗi hi vào cuối a.txt mà giữ nội dung cũ, dùng lệnh nào?",
    "options": [
      "echo hi >> a.txt",
      "tail -n 5 app.log",
      "echo hi > a.txt",
      "grep error app.log"
    ],
    "answer": 0,
    "explanation": "echo hi >> a.txt: nối thêm chuỗi hi vào cuối a.txt mà giữ nội dung cũ, dùng lệnh nào."
  },
  {
    "id": 65,
    "section": "TH-02",
    "topic": "cat a.txt ",
    "question": "Muốn truyền nội dung a.txt sang grep để chỉ in các dòng có hi, dùng lệnh nào?",
    "options": [
      "cat intro.txt",
      "cat a.txt ",
      "wc -l intro.txt",
      "echo hi >> a.txt"
    ],
    "answer": 1,
    "explanation": "cat a.txt : truyền nội dung a.txt sang grep để chỉ in các dòng có hi, dùng lệnh nào."
  },
  {
    "id": 66,
    "section": "TH-02",
    "topic": "echo hi ",
    "question": "Muốn vừa in hi ra màn hình vừa ghi hi vào a.txt, dùng lệnh nào?",
    "options": [
      "cat a.txt ",
      "less intro.txt",
      "echo hi ",
      "wc -w intro.txt"
    ],
    "answer": 2,
    "explanation": "echo hi : vừa in hi ra màn hình vừa ghi hi vào a.txt, dùng lệnh nào."
  },
  {
    "id": 67,
    "section": "TH-02",
    "topic": "grep error app.log",
    "question": "Muốn tìm các dòng chứa error trong app.log, dùng lệnh nào?",
    "options": [
      "echo hi > a.txt",
      "echo hi ",
      "head -n 5 app.log",
      "grep error app.log"
    ],
    "answer": 3,
    "explanation": "grep error app.log: tìm các dòng chứa error trong app.log, dùng lệnh nào."
  },
  {
    "id": 68,
    "section": "TH-02",
    "topic": "sort fruits.txt",
    "question": "Muốn sắp xếp các dòng trong fruits.txt theo thứ tự mặc định, dùng lệnh nào?",
    "options": [
      "sort fruits.txt",
      "cut -d ':' -f 1 /etc/passwd",
      "uniq fruits.txt",
      "tr 'a-z' 'A-Z'"
    ],
    "answer": 0,
    "explanation": "sort fruits.txt: sắp xếp các dòng trong fruits.txt theo thứ tự mặc định, dùng lệnh nào."
  },
  {
    "id": 69,
    "section": "TH-02",
    "topic": "uniq fruits.txt",
    "question": "Muốn loại bỏ các dòng trùng nhau nằm liền kề trong fruits.txt, dùng lệnh nào?",
    "options": [
      "find . -name '*.txt'",
      "uniq fruits.txt",
      "tr 'a-z' 'A-Z'",
      "uniq -c fruits.txt"
    ],
    "answer": 1,
    "explanation": "uniq fruits.txt: loại bỏ các dòng trùng nhau nằm liền kề trong fruits.txt, dùng lệnh nào."
  },
  {
    "id": 70,
    "section": "TH-02",
    "topic": "uniq -c fruits.txt",
    "question": "Muốn đếm số lần lặp của từng nhóm dòng giống nhau nằm liền kề, dùng lệnh nào?",
    "options": [
      "cut -d ':' -f 1 /etc/passwd",
      "sort fruits.txt",
      "uniq -c fruits.txt",
      "find . -name '*.txt'"
    ],
    "answer": 2,
    "explanation": "uniq -c fruits.txt: đếm số lần lặp của từng nhóm dòng giống nhau nằm liền kề, dùng lệnh nào."
  },
  {
    "id": 71,
    "section": "TH-02",
    "topic": "cut -d ':' -f 1 /etc/passwd",
    "question": "Muốn lấy trường thứ nhất của mỗi dòng trong /etc/passwd, dùng dấu : để phân tách, dùng lệnh nào?",
    "options": [
      "sort fruits.txt",
      "tr 'a-z' 'A-Z'",
      "uniq fruits.txt",
      "cut -d ':' -f 1 /etc/passwd"
    ],
    "answer": 3,
    "explanation": "cut -d ':' -f 1 /etc/passwd: lấy trường thứ nhất của mỗi dòng trong /etc/passwd, dùng dấu : để phân tách, dùng lệnh nào."
  },
  {
    "id": 72,
    "section": "TH-02",
    "topic": "tr 'a-z' 'A-Z'",
    "question": "Muốn chuyển chữ thường thành chữ hoa trong dữ liệu đầu vào, dùng lệnh nào?",
    "options": [
      "tr 'a-z' 'A-Z'",
      "uniq fruits.txt",
      "find . -name '*.txt'",
      "uniq -c fruits.txt"
    ],
    "answer": 0,
    "explanation": "tr 'a-z' 'A-Z': chuyển chữ thường thành chữ hoa trong dữ liệu đầu vào, dùng lệnh nào."
  },
  {
    "id": 73,
    "section": "TH-02",
    "topic": "find . -name '*.txt'",
    "question": "Muốn tìm các tệp có đuôi .txt từ thư mục hiện tại trở xuống, dùng lệnh nào?",
    "options": [
      "cut -d ':' -f 1 /etc/passwd",
      "find . -name '*.txt'",
      "uniq -c fruits.txt",
      "sort fruits.txt"
    ],
    "answer": 1,
    "explanation": "find . -name '*.txt': tìm các tệp có đuôi .txt từ thư mục hiện tại trở xuống, dùng lệnh nào."
  },
  {
    "id": 74,
    "section": "TH-02",
    "topic": "chmod +x hello.sh",
    "question": "Muốn bổ sung quyền thực thi cho hello.sh, dùng lệnh nào?",
    "options": [
      "chmod 755 hello.sh",
      "ls -l",
      "chmod +x hello.sh",
      "r"
    ],
    "answer": 2,
    "explanation": "chmod +x hello.sh: bổ sung quyền thực thi cho hello.sh, dùng lệnh nào."
  },
  {
    "id": 75,
    "section": "TH-02",
    "topic": "ls -l (permissions)",
    "question": "Muốn xem chuỗi quyền truy cập owner/group/others của các tệp, dùng lệnh nào?",
    "options": [
      "w",
      "chmod 644 intro.txt",
      "ls -l",
      "ls -l (permissions)"
    ],
    "answer": 3,
    "explanation": "ls -l (permissions): xem chuỗi quyền truy cập owner/group/others của các tệp, dùng lệnh nào."
  },
  {
    "id": 76,
    "section": "TH-02",
    "topic": "r",
    "question": "Trong quyền Linux, ký hiệu nào biểu thị quyền đọc với giá trị số 4?",
    "options": [
      "r",
      "w",
      "x",
      "s"
    ],
    "answer": 0,
    "explanation": "r: Trong quyền Linux, ký hiệu nào biểu thị quyền đọc với giá trị số 4."
  },
  {
    "id": 77,
    "section": "TH-02",
    "topic": "w",
    "question": "Trong quyền Linux, ký hiệu nào biểu thị quyền ghi với giá trị số 2?",
    "options": [
      "t",
      "w",
      "r",
      "x"
    ],
    "answer": 1,
    "explanation": "w: Trong quyền Linux, ký hiệu nào biểu thị quyền ghi với giá trị số 2."
  },
  {
    "id": 78,
    "section": "TH-02",
    "topic": "x",
    "question": "Trong quyền Linux, ký hiệu nào biểu thị quyền thực thi với giá trị số 1?",
    "options": [
      "w",
      "s",
      "x",
      "r"
    ],
    "answer": 2,
    "explanation": "x: Trong quyền Linux, ký hiệu nào biểu thị quyền thực thi với giá trị số 1."
  },
  {
    "id": 79,
    "section": "TH-02",
    "topic": "chmod 755 hello.sh",
    "question": "Muốn cấp rwx cho chủ và r-x cho nhóm, người khác trên hello.sh, dùng lệnh nào?",
    "options": [
      "chmod +x hello.sh",
      "w",
      "ls -l",
      "chmod 755 hello.sh"
    ],
    "answer": 3,
    "explanation": "chmod 755 hello.sh: cấp rwx cho chủ và r-x cho nhóm, người khác trên hello.sh, dùng lệnh nào."
  },
  {
    "id": 80,
    "section": "TH-02",
    "topic": "chmod 644 intro.txt",
    "question": "Muốn cấp rw- cho chủ và r-- cho nhóm, người khác trên intro.txt, dùng lệnh nào?",
    "options": [
      "chmod 644 intro.txt",
      "ls -l (permissions)",
      "x",
      "ls -l"
    ],
    "answer": 0,
    "explanation": "chmod 644 intro.txt: cấp rw- cho chủ và r-- cho nhóm, người khác trên intro.txt, dùng lệnh nào."
  },
  {
    "id": 81,
    "section": "TH-02",
    "topic": "tar -czf out.tar.gz data",
    "question": "Muốn tạo tệp nén gzip out.tar.gz chứa thư mục data, dùng lệnh nào?",
    "options": [
      "bash hello.sh",
      "tar -czf out.tar.gz data",
      "tar -tzf out.tar.gz",
      "less intro.txt"
    ],
    "answer": 1,
    "explanation": "tar -czf out.tar.gz data: tạo tệp nén gzip out.tar.gz chứa thư mục data, dùng lệnh nào."
  },
  {
    "id": 82,
    "section": "TH-02",
    "topic": "tar -tzf out.tar.gz",
    "question": "Muốn xem danh sách tệp bên trong out.tar.gz mà không giải nén, dùng lệnh nào?",
    "options": [
      "sort fruits.txt | uniq -c",
      "sort fruits.txt ",
      "tar -tzf out.tar.gz",
      "tar -xzf out.tar.gz"
    ],
    "answer": 2,
    "explanation": "tar -tzf out.tar.gz: xem danh sách tệp bên trong out.tar.gz mà không giải nén, dùng lệnh nào."
  },
  {
    "id": 83,
    "section": "TH-02",
    "topic": "tar -xzf out.tar.gz",
    "question": "Muốn giải nén out.tar.gz vào thư mục hiện tại, dùng lệnh nào?",
    "options": [
      "tar -xzf out.tar.gz -C /tmp",
      "tail -n 5 app.log",
      "tar -czf out.tar.gz data",
      "tar -xzf out.tar.gz"
    ],
    "answer": 3,
    "explanation": "tar -xzf out.tar.gz: giải nén out.tar.gz vào thư mục hiện tại, dùng lệnh nào."
  },
  {
    "id": 84,
    "section": "TH-02",
    "topic": "tar -xzf out.tar.gz -C /tmp",
    "question": "Muốn giải nén out.tar.gz vào thư mục /tmp, dùng lệnh nào?",
    "options": [
      "tar -xzf out.tar.gz -C /tmp",
      "less intro.txt",
      "bash hello.sh",
      "tar -tzf out.tar.gz"
    ],
    "answer": 0,
    "explanation": "tar -xzf out.tar.gz -C /tmp: giải nén out.tar.gz vào thư mục /tmp, dùng lệnh nào."
  },
  {
    "id": 85,
    "section": "TH-02",
    "topic": "less intro.txt",
    "question": "Muốn xem nội dung intro.txt theo từng trang thay vì chỉ nêu tên tệp, dùng lệnh nào?",
    "options": [
      "tar -xzf out.tar.gz",
      "less intro.txt",
      "sort fruits.txt | uniq -c",
      "sort fruits.txt "
    ],
    "answer": 1,
    "explanation": "less intro.txt: xem nội dung intro.txt theo từng trang thay vì chỉ nêu tên tệp, dùng lệnh nào."
  },
  {
    "id": 86,
    "section": "TH-02",
    "topic": "sort fruits.txt | uniq -c",
    "question": "Muốn sắp xếp fruits.txt và đếm số lần xuất hiện của mỗi dòng, dùng lệnh nào?",
    "options": [
      "tar -czf out.tar.gz data",
      "tar -xzf out.tar.gz -C /tmp",
      "sort fruits.txt | uniq -c",
      "tail -n 5 app.log"
    ],
    "answer": 2,
    "explanation": "sort fruits.txt | uniq -c: sắp xếp fruits.txt và đếm số lần xuất hiện của mỗi dòng, dùng lệnh nào."
  },
  {
    "id": 87,
    "section": "TH-02",
    "topic": "tail -n 5 app.log",
    "question": "Muốn xem 5 dòng cuối của tệp nhật ký app.log, dùng lệnh nào?",
    "options": [
      "bash hello.sh",
      "tar -tzf out.tar.gz",
      "less intro.txt",
      "tail -n 5 app.log"
    ],
    "answer": 3,
    "explanation": "tail -n 5 app.log: xem 5 dòng cuối của tệp nhật ký app.log, dùng lệnh nào."
  },
  {
    "id": 88,
    "section": "TH-02",
    "topic": "bash hello.sh",
    "question": "Muốn chạy tệp hello.sh bằng Bash ngay cả khi chưa cấp quyền execute, dùng lệnh nào?",
    "options": [
      "bash hello.sh",
      "sort fruits.txt ",
      "tar -xzf out.tar.gz",
      "sort fruits.txt | uniq -c"
    ],
    "answer": 0,
    "explanation": "bash hello.sh: chạy tệp hello.sh bằng Bash ngay cả khi chưa cấp quyền execute, dùng lệnh nào."
  },
  {
    "id": 89,
    "section": "TH-02",
    "topic": "sort fruits.txt ",
    "question": "Muốn thống kê các dòng trùng nhau trong fruits.txt sau khi sắp xếp, dùng lệnh nào?",
    "options": [
      "tail -n 5 app.log",
      "sort fruits.txt ",
      "tar -czf out.tar.gz data",
      "tar -xzf out.tar.gz -C /tmp"
    ],
    "answer": 1,
    "explanation": "sort fruits.txt : thống kê các dòng trùng nhau trong fruits.txt sau khi sắp xếp, dùng lệnh nào."
  },
  {
    "id": 90,
    "section": "TH-02",
    "topic": "ls -ld data",
    "question": "Muốn xem thông tin chính thư mục data thay vì liệt kê nội dung của nó, dùng lệnh nào?",
    "options": [
      "tee -a out.txt",
      "rm -r data",
      "ls -ld data",
      "> ghi đè; >> nối thêm"
    ],
    "answer": 2,
    "explanation": "ls -ld data: xem thông tin chính thư mục data thay vì liệt kê nội dung của nó, dùng lệnh nào."
  },
  {
    "id": 91,
    "section": "TH-02",
    "topic": "rm -r data",
    "question": "Muốn xóa thư mục data và toàn bộ tệp, thư mục con bên trong, dùng lệnh nào?",
    "options": [
      "ls -ld data",
      "drwxr-x---",
      "cp -r src dest",
      "rm -r data"
    ],
    "answer": 3,
    "explanation": "rm -r data: xóa thư mục data và toàn bộ tệp, thư mục con bên trong, dùng lệnh nào."
  },
  {
    "id": 92,
    "section": "TH-02",
    "topic": "cp -r src dest",
    "question": "Muốn sao chép thư mục src và toàn bộ nội dung sang dest, dùng lệnh nào?",
    "options": [
      "cp -r src dest",
      "rm -r data",
      "> ghi đè; >> nối thêm",
      "tee -a out.txt"
    ],
    "answer": 0,
    "explanation": "cp -r src dest: sao chép thư mục src và toàn bộ nội dung sang dest, dùng lệnh nào."
  },
  {
    "id": 93,
    "section": "TH-02",
    "topic": "tee -a out.txt",
    "question": "Muốn nối dữ liệu vào out.txt đồng thời in ra stdout, dùng lệnh nào?",
    "options": [
      "drwxr-x---",
      "tee -a out.txt",
      "cp -r src dest",
      "ls -ld data"
    ],
    "answer": 1,
    "explanation": "tee -a out.txt: nối dữ liệu vào out.txt đồng thời in ra stdout, dùng lệnh nào."
  },
  {
    "id": 94,
    "section": "TH-02",
    "topic": "drwxr-x---",
    "question": "Chuỗi quyền nào biểu thị thư mục với owner rwx, group r-x, others không quyền?",
    "options": [
      "-rwxr-x---",
      "drwxr-xr-x",
      "drwxr-x---",
      "drwxrwx---"
    ],
    "answer": 2,
    "explanation": "drwxr-x---: Chuỗi quyền nào biểu thị thư mục với owner rwx, group r-x, others không quyền."
  },
  {
    "id": 95,
    "section": "TH-02",
    "topic": "> ghi đè; >> nối thêm",
    "question": "Phát biểu nào mô tả đúng sự khác nhau giữa toán tử > và >> khi ghi vào tệp?",
    "options": [
      "> nối thêm; >> ghi đè",
      "Cả hai đều chỉ đọc tệp",
      "Cả hai đều xóa tệp",
      "> ghi đè; >> nối thêm"
    ],
    "answer": 3,
    "explanation": "> ghi đè; >> nối thêm: Phát biểu nào mô tả đúng sự khác nhau giữa toán tử > và >> khi ghi vào tệp."
  },
  {
    "id": 96,
    "section": "TH-03",
    "topic": "whoami",
    "question": "Muốn biết tên tài khoản đang thực thi shell hiện tại, dùng lệnh nào?",
    "options": [
      "whoami",
      "id",
      "UID",
      "login shell"
    ],
    "answer": 0,
    "explanation": "whoami: biết tên tài khoản đang thực thi shell hiện tại, dùng lệnh nào."
  },
  {
    "id": 97,
    "section": "TH-03",
    "topic": "id",
    "question": "Muốn xem UID, GID chính và các nhóm của người dùng hiện tại, dùng lệnh nào?",
    "options": [
      "/etc/passwd",
      "id",
      "groups",
      "GID"
    ],
    "answer": 1,
    "explanation": "id: xem UID, GID chính và các nhóm của người dùng hiện tại, dùng lệnh nào."
  },
  {
    "id": 98,
    "section": "TH-03",
    "topic": "groups",
    "question": "Muốn xem danh sách nhóm mà người dùng hiện tại tham gia, dùng lệnh nào?",
    "options": [
      "home",
      "/etc/shadow",
      "groups",
      "sudo -v"
    ],
    "answer": 2,
    "explanation": "groups: xem danh sách nhóm mà người dùng hiện tại tham gia, dùng lệnh nào."
  },
  {
    "id": 99,
    "section": "TH-03",
    "topic": "sudo -v",
    "question": "Muốn xác thực hoặc làm mới thông tin xác thực sudo mà không chạy lệnh quản trị, dùng lệnh nào?",
    "options": [
      "UID",
      "login shell",
      "name:x:UID:GID:GECOS:home:shell",
      "sudo -v"
    ],
    "answer": 3,
    "explanation": "sudo -v: xác thực hoặc làm mới thông tin xác thực sudo mà không chạy lệnh quản trị, dùng lệnh nào."
  },
  {
    "id": 100,
    "section": "TH-03",
    "topic": "UID",
    "question": "Trong Linux, mã số định danh duy nhất của một tài khoản người dùng gọi là gì?",
    "options": [
      "UID",
      "GID",
      "PID",
      "PPID"
    ],
    "answer": 0,
    "explanation": "UID: mã số định danh duy nhất của một tài khoản người dùng gọi là gì."
  },
  {
    "id": 101,
    "section": "TH-03",
    "topic": "GID",
    "question": "Trong Linux, mã số định danh một nhóm người dùng gọi là gì?",
    "options": [
      "SID",
      "GID",
      "UID",
      "PID"
    ],
    "answer": 1,
    "explanation": "GID: mã số định danh một nhóm người dùng gọi là gì."
  },
  {
    "id": 102,
    "section": "TH-03",
    "topic": "home",
    "question": "Thuật ngữ nào chỉ thư mục cá nhân mặc định của người dùng?",
    "options": [
      "GID",
      "sudo",
      "home",
      "login shell"
    ],
    "answer": 2,
    "explanation": "home: Thuật ngữ nào chỉ thư mục cá nhân mặc định của người dùng."
  },
  {
    "id": 103,
    "section": "TH-03",
    "topic": "login shell",
    "question": "Thuật ngữ nào chỉ trình thông dịch lệnh được dùng khi người dùng đăng nhập?",
    "options": [
      "home",
      "UID",
      "GID",
      "login shell"
    ],
    "answer": 3,
    "explanation": "login shell: Thuật ngữ nào chỉ trình thông dịch lệnh được dùng khi người dùng đăng nhập."
  },
  {
    "id": 104,
    "section": "TH-03",
    "topic": "/etc/passwd",
    "question": "Tệp hệ thống nào chứa thông tin tài khoản như UID, GID, home và shell?",
    "options": [
      "/etc/passwd",
      "/etc/shadow",
      "getent passwd an",
      "userdel -r an"
    ],
    "answer": 0,
    "explanation": "/etc/passwd: Tệp hệ thống nào chứa thông tin tài khoản như UID, GID, home và shell."
  },
  {
    "id": 105,
    "section": "TH-03",
    "topic": "/etc/shadow",
    "question": "Tệp hệ thống nào lưu thông tin hash mật khẩu và thời hạn mật khẩu?",
    "options": [
      "passwd an",
      "/etc/shadow",
      "name:x:UID:GID:GECOS:home:shell",
      "su - an"
    ],
    "answer": 1,
    "explanation": "/etc/shadow: Tệp hệ thống nào lưu thông tin hash mật khẩu và thời hạn mật khẩu."
  },
  {
    "id": 106,
    "section": "TH-03",
    "topic": "name:x:UID:GID:GECOS:home:shell",
    "question": "Một dòng trong /etc/passwd thường có thứ tự các trường thông tin nào?",
    "options": [
      "UID:name:home:GID:shell",
      "name:password:home:UID",
      "name:x:UID:GID:GECOS:home:shell",
      "name:UID:GID:home:shell"
    ],
    "answer": 2,
    "explanation": "name:x:UID:GID:GECOS:home:shell: Một dòng trong /etc/passwd thường có thứ tự các trường thông tin nào."
  },
  {
    "id": 107,
    "section": "TH-03",
    "topic": "adduser an",
    "question": "Muốn tạo tài khoản mới tên an trên Ubuntu bằng công cụ tương tác, dùng lệnh nào?",
    "options": [
      "getent passwd an",
      "userdel -r an",
      "passwd -u an",
      "adduser an"
    ],
    "answer": 3,
    "explanation": "adduser an: tạo tài khoản mới tên an trên Ubuntu bằng công cụ tương tác, dùng lệnh nào."
  },
  {
    "id": 108,
    "section": "TH-03",
    "topic": "getent passwd an",
    "question": "Muốn tra cứu bản ghi tài khoản an qua cơ sở dữ liệu người dùng hệ thống, dùng lệnh nào?",
    "options": [
      "getent passwd an",
      "su - an",
      "passwd an",
      "passwd -S an"
    ],
    "answer": 0,
    "explanation": "getent passwd an: tra cứu bản ghi tài khoản an qua cơ sở dữ liệu người dùng hệ thống, dùng lệnh nào."
  },
  {
    "id": 109,
    "section": "TH-03",
    "topic": "su - an",
    "question": "Muốn chuyển sang tài khoản an và nạp môi trường đăng nhập của tài khoản đó, dùng lệnh nào?",
    "options": [
      "whoami",
      "su - an",
      "exit",
      "passwd -l an"
    ],
    "answer": 1,
    "explanation": "su - an: chuyển sang tài khoản an và nạp môi trường đăng nhập của tài khoản đó, dùng lệnh nào."
  },
  {
    "id": 110,
    "section": "TH-03",
    "topic": "exit",
    "question": "Muốn thoát khỏi shell hiện tại, dùng lệnh nào?",
    "options": [
      "passwd -u an",
      "id",
      "exit",
      "userdel -r an"
    ],
    "answer": 2,
    "explanation": "exit: thoát khỏi shell hiện tại, dùng lệnh nào."
  },
  {
    "id": 111,
    "section": "TH-03",
    "topic": "userdel -r an",
    "question": "Muốn xóa tài khoản an cùng thư mục home và mail spool của tài khoản, dùng lệnh nào?",
    "options": [
      "passwd an",
      "passwd -S an",
      "groups",
      "userdel -r an"
    ],
    "answer": 3,
    "explanation": "userdel -r an: xóa tài khoản an cùng thư mục home và mail spool của tài khoản, dùng lệnh nào."
  },
  {
    "id": 112,
    "section": "TH-03",
    "topic": "passwd an",
    "question": "Muốn đặt hoặc thay đổi mật khẩu cho tài khoản an, dùng lệnh nào?",
    "options": [
      "passwd an",
      "passwd -l an",
      "whoami",
      "sudo -v"
    ],
    "answer": 0,
    "explanation": "passwd an: đặt hoặc thay đổi mật khẩu cho tài khoản an, dùng lệnh nào."
  },
  {
    "id": 113,
    "section": "TH-03",
    "topic": "passwd -l an",
    "question": "Muốn khóa đăng nhập bằng mật khẩu của tài khoản an, dùng lệnh nào?",
    "options": [
      "UID",
      "passwd -l an",
      "passwd -u an",
      "id"
    ],
    "answer": 1,
    "explanation": "passwd -l an: khóa đăng nhập bằng mật khẩu của tài khoản an, dùng lệnh nào."
  },
  {
    "id": 114,
    "section": "TH-03",
    "topic": "passwd -u an",
    "question": "Muốn mở khóa mật khẩu của tài khoản an sau khi bị khóa, dùng lệnh nào?",
    "options": [
      "groups",
      "GID",
      "passwd -u an",
      "passwd -S an"
    ],
    "answer": 2,
    "explanation": "passwd -u an: mở khóa mật khẩu của tài khoản an sau khi bị khóa, dùng lệnh nào."
  },
  {
    "id": 115,
    "section": "TH-03",
    "topic": "passwd -S an",
    "question": "Muốn xem trạng thái mật khẩu của tài khoản an, dùng lệnh nào?",
    "options": [
      "whoami",
      "sudo -v",
      "home",
      "passwd -S an"
    ],
    "answer": 3,
    "explanation": "passwd -S an: xem trạng thái mật khẩu của tài khoản an, dùng lệnh nào."
  },
  {
    "id": 116,
    "section": "TH-03",
    "topic": "groupadd dev",
    "question": "Muốn tạo nhóm người dùng tên dev, dùng lệnh nào?",
    "options": [
      "groupadd dev",
      "setgid directory",
      "groupdel dev",
      "usermod -G dev an"
    ],
    "answer": 0,
    "explanation": "groupadd dev: tạo nhóm người dùng tên dev, dùng lệnh nào."
  },
  {
    "id": 117,
    "section": "TH-03",
    "topic": "getent group dev",
    "question": "Muốn tra cứu thông tin nhóm dev trong cơ sở dữ liệu nhóm, dùng lệnh nào?",
    "options": [
      "usermod -g dev an",
      "getent group dev",
      "ls -ld /srv/shared",
      "newgrp dev"
    ],
    "answer": 1,
    "explanation": "getent group dev: tra cứu thông tin nhóm dev trong cơ sở dữ liệu nhóm, dùng lệnh nào."
  },
  {
    "id": 118,
    "section": "TH-03",
    "topic": "groupdel dev",
    "question": "Muốn xóa nhóm dev khỏi hệ thống, dùng lệnh nào?",
    "options": [
      "usermod -aG dev an",
      "primary group",
      "groupdel dev",
      "groupadd dev"
    ],
    "answer": 2,
    "explanation": "groupdel dev: xóa nhóm dev khỏi hệ thống, dùng lệnh nào."
  },
  {
    "id": 119,
    "section": "TH-03",
    "topic": "newgrp dev",
    "question": "Muốn bắt đầu shell mới với nhóm hiện hành là dev, dùng lệnh nào?",
    "options": [
      "getent group dev",
      "usermod -G dev an",
      "supplementary group",
      "newgrp dev"
    ],
    "answer": 3,
    "explanation": "newgrp dev: bắt đầu shell mới với nhóm hiện hành là dev, dùng lệnh nào."
  },
  {
    "id": 120,
    "section": "TH-03",
    "topic": "usermod -aG dev an",
    "question": "Muốn thêm tài khoản an vào nhóm phụ dev mà giữ các nhóm phụ hiện có, dùng lệnh nào?",
    "options": [
      "usermod -aG dev an",
      "groupdel dev",
      "usermod -g dev an",
      "/srv"
    ],
    "answer": 0,
    "explanation": "usermod -aG dev an: thêm tài khoản an vào nhóm phụ dev mà giữ các nhóm phụ hiện có, dùng lệnh nào."
  },
  {
    "id": 121,
    "section": "TH-03",
    "topic": "usermod -G dev an",
    "question": "Muốn thay toàn bộ danh sách nhóm phụ của an thành dev, dùng lệnh nào?",
    "options": [
      "chown root:dev /srv/shared",
      "usermod -G dev an",
      "newgrp dev",
      "primary group"
    ],
    "answer": 1,
    "explanation": "usermod -G dev an: thay toàn bộ danh sách nhóm phụ của an thành dev, dùng lệnh nào."
  },
  {
    "id": 122,
    "section": "TH-03",
    "topic": "usermod -g dev an",
    "question": "Muốn đổi nhóm chính của tài khoản an thành dev, dùng lệnh nào?",
    "options": [
      "supplementary group",
      "chmod 2770 /srv/shared",
      "usermod -g dev an",
      "usermod -aG dev an"
    ],
    "answer": 2,
    "explanation": "usermod -g dev an: đổi nhóm chính của tài khoản an thành dev, dùng lệnh nào."
  },
  {
    "id": 123,
    "section": "TH-03",
    "topic": "primary group",
    "question": "Nhóm được xác định bằng GID chính của người dùng được gọi là gì?",
    "options": [
      "supplementary group",
      "sudo group",
      "process group",
      "primary group"
    ],
    "answer": 3,
    "explanation": "primary group: Nhóm được xác định bằng GID chính của người dùng được gọi là gì."
  },
  {
    "id": 124,
    "section": "TH-03",
    "topic": "supplementary group",
    "question": "Nhóm người dùng tham gia ngoài nhóm chính được gọi là gì?",
    "options": [
      "supplementary group",
      "primary group",
      "owner",
      "others"
    ],
    "answer": 0,
    "explanation": "supplementary group: Nhóm người dùng tham gia ngoài nhóm chính được gọi là gì."
  },
  {
    "id": 125,
    "section": "TH-03",
    "topic": "/srv",
    "question": "Theo quy ước Linux, thư mục nào dùng lưu dữ liệu được cung cấp bởi các dịch vụ?",
    "options": [
      "groupadd dev",
      "/srv",
      "primary group",
      "chmod 2770 /srv/shared"
    ],
    "answer": 1,
    "explanation": "/srv: Theo quy ước Linux, thư mục nào dùng lưu dữ liệu được cung cấp bởi các dịch vụ."
  },
  {
    "id": 126,
    "section": "TH-03",
    "topic": "chown root:dev /srv/shared",
    "question": "Muốn đổi chủ sở hữu /srv/shared thành root và nhóm sở hữu thành dev, dùng lệnh nào?",
    "options": [
      "setgid directory",
      "getent group dev",
      "chown root:dev /srv/shared",
      "supplementary group"
    ],
    "answer": 2,
    "explanation": "chown root:dev /srv/shared: đổi chủ sở hữu /srv/shared thành root và nhóm sở hữu thành dev, dùng lệnh nào."
  },
  {
    "id": 127,
    "section": "TH-03",
    "topic": "chmod 2770 /srv/shared",
    "question": "Muốn bật setgid và cấp quyền 770 cho thư mục /srv/shared, dùng lệnh nào?",
    "options": [
      "/srv",
      "ls -ld /srv/shared",
      "groupdel dev",
      "chmod 2770 /srv/shared"
    ],
    "answer": 3,
    "explanation": "chmod 2770 /srv/shared: bật setgid và cấp quyền 770 cho thư mục /srv/shared, dùng lệnh nào."
  },
  {
    "id": 128,
    "section": "TH-03",
    "topic": "setgid directory",
    "question": "Bit quyền nào giúp tệp mới trong thư mục thường kế thừa nhóm sở hữu của thư mục cha?",
    "options": [
      "setgid directory",
      "setuid",
      "sticky bit",
      "umask"
    ],
    "answer": 0,
    "explanation": "setgid directory: Bit quyền nào giúp tệp mới trong thư mục thường kế thừa nhóm sở hữu của thư mục cha."
  },
  {
    "id": 129,
    "section": "TH-03",
    "topic": "ls -ld /srv/shared",
    "question": "Muốn xem quyền và chủ sở hữu của chính thư mục /srv/shared, dùng lệnh nào?",
    "options": [
      "usermod -aG dev an",
      "ls -ld /srv/shared",
      "chmod 2770 /srv/shared",
      "getent group dev"
    ],
    "answer": 1,
    "explanation": "ls -ld /srv/shared: xem quyền và chủ sở hữu của chính thư mục /srv/shared, dùng lệnh nào."
  },
  {
    "id": 130,
    "section": "TH-03",
    "topic": "owner",
    "question": "Trong phân quyền Linux, thuật ngữ nào chỉ người dùng sở hữu tệp?",
    "options": [
      "others",
      "root directory",
      "owner",
      "group"
    ],
    "answer": 2,
    "explanation": "owner: Trong phân quyền Linux, thuật ngữ nào chỉ người dùng sở hữu tệp."
  },
  {
    "id": 131,
    "section": "TH-03",
    "topic": "group",
    "question": "Trong phân quyền Linux, thuật ngữ nào chỉ nhóm sở hữu tệp?",
    "options": [
      "owner",
      "others",
      "home",
      "group"
    ],
    "answer": 3,
    "explanation": "group: Trong phân quyền Linux, thuật ngữ nào chỉ nhóm sở hữu tệp."
  },
  {
    "id": 132,
    "section": "TH-03",
    "topic": "others",
    "question": "Trong phân quyền Linux, thuật ngữ nào chỉ các người dùng không thuộc chủ hay nhóm được áp dụng?",
    "options": [
      "others",
      "owner",
      "group",
      "root"
    ],
    "answer": 0,
    "explanation": "others: Trong phân quyền Linux, thuật ngữ nào chỉ các người dùng không thuộc chủ hay nhóm được áp dụng."
  },
  {
    "id": 133,
    "section": "TH-03",
    "topic": "Permission denied",
    "question": "Khi người dùng không đủ quyền truy cập tệp, thông báo lỗi thường gặp là gì?",
    "options": [
      "No space left on device",
      "Permission denied",
      "File not found",
      "Connection refused"
    ],
    "answer": 1,
    "explanation": "Permission denied: Khi người dùng không đủ quyền truy cập tệp, thông báo lỗi thường gặp là gì."
  },
  {
    "id": 134,
    "section": "TH-03",
    "topic": "sudo group",
    "question": "Trên Ubuntu, nhóm nào thường được cấp quyền thực thi lệnh qua sudo?",
    "options": [
      "audio",
      "video",
      "sudo group",
      "users"
    ],
    "answer": 2,
    "explanation": "sudo group: nhóm nào thường được cấp quyền thực thi lệnh qua sudo."
  },
  {
    "id": 135,
    "section": "TH-03",
    "topic": "getent group sudo",
    "question": "Muốn xem danh sách thành viên của nhóm sudo, dùng lệnh nào?",
    "options": [
      "others",
      "least privilege",
      "ls -l",
      "getent group sudo"
    ],
    "answer": 3,
    "explanation": "getent group sudo: xem danh sách thành viên của nhóm sudo, dùng lệnh nào."
  },
  {
    "id": 136,
    "section": "TH-03",
    "topic": "least privilege",
    "question": "Nguyên tắc bảo mật chỉ cấp đúng quyền cần thiết cho công việc được gọi là gì?",
    "options": [
      "least privilege",
      "full access",
      "public access",
      "guest mode"
    ],
    "answer": 0,
    "explanation": "least privilege: Nguyên tắc bảo mật chỉ cấp đúng quyền cần thiết cho công việc được gọi là gì."
  },
  {
    "id": 137,
    "section": "TH-03",
    "topic": "PuTTYgen",
    "question": "Trên Windows, công cụ nào dùng tạo cặp khóa SSH cho PuTTY?",
    "options": [
      "systemctl restart ssh",
      "PuTTYgen",
      "/root/.ssh",
      "chmod 600 authorized_keys"
    ],
    "answer": 1,
    "explanation": "PuTTYgen: Trên Windows, công cụ nào dùng tạo cặp khóa SSH cho PuTTY."
  },
  {
    "id": 138,
    "section": "TH-03",
    "topic": "PuTTY",
    "question": "Trên Windows, ứng dụng nào dùng kết nối SSH tới máy chủ?",
    "options": [
      "/etc/ssh/sshd_config",
      "PuTTYgen",
      "PuTTY",
      "authorized_keys"
    ],
    "answer": 2,
    "explanation": "PuTTY: Trên Windows, ứng dụng nào dùng kết nối SSH tới máy chủ."
  },
  {
    "id": 139,
    "section": "TH-03",
    "topic": "ssh -i key user@host",
    "question": "Muốn kết nối SSH và chỉ định tệp khóa riêng, dùng cú pháp nào?",
    "options": [
      "chmod 700 /root/.ssh",
      "PermitRootLogin prohibit-password",
      "PuTTY",
      "ssh -i key user@host"
    ],
    "answer": 3,
    "explanation": "ssh -i key user@host: kết nối SSH và chỉ định tệp khóa riêng, dùng cú pháp nào."
  },
  {
    "id": 140,
    "section": "TH-03",
    "topic": ".ppk",
    "question": "Tệp khóa riêng có đuôi nào thường được PuTTY sử dụng?",
    "options": [
      ".ppk",
      "chmod 600 authorized_keys",
      "systemctl restart ssh",
      "ssh -i key user@host"
    ],
    "answer": 0,
    "explanation": ".ppk: Tệp khóa riêng có đuôi nào thường được PuTTY sử dụng."
  },
  {
    "id": 141,
    "section": "TH-03",
    "topic": "public key",
    "question": "Loại khóa SSH nào được đặt trên máy chủ để xác thực người dùng?",
    "options": [
      ".ppk",
      "public key",
      "/etc/ssh/sshd_config",
      "PuTTYgen"
    ],
    "answer": 1,
    "explanation": "public key: Loại khóa SSH nào được đặt trên máy chủ để xác thực người dùng."
  },
  {
    "id": 142,
    "section": "TH-03",
    "topic": "private key",
    "question": "Loại khóa SSH nào phải được giữ bí mật ở phía máy khách?",
    "options": [
      "PuTTY",
      "public key",
      "private key",
      "PermitRootLogin prohibit-password"
    ],
    "answer": 2,
    "explanation": "private key: Loại khóa SSH nào phải được giữ bí mật ở phía máy khách."
  },
  {
    "id": 143,
    "section": "TH-03",
    "topic": "RSA-2048",
    "question": "RSA-2048 nghĩa là thuật toán RSA sử dụng khóa dài bao nhiêu bit?",
    "options": [
      "2048 byte",
      "256 bit",
      "1024 byte",
      "RSA-2048"
    ],
    "answer": 3,
    "explanation": "RSA-2048: RSA-2048 nghĩa là thuật toán RSA sử dụng khóa dài bao nhiêu bit."
  },
  {
    "id": 144,
    "section": "TH-03",
    "topic": "/root/.ssh",
    "question": "Thư mục nào thường chứa tệp SSH của tài khoản root?",
    "options": [
      "/root/.ssh",
      "PuTTYgen",
      ".ppk",
      "RSA-2048"
    ],
    "answer": 0,
    "explanation": "/root/.ssh: Thư mục nào thường chứa tệp SSH của tài khoản root."
  },
  {
    "id": 145,
    "section": "TH-03",
    "topic": "authorized_keys",
    "question": "Tệp nào chứa danh sách khóa công khai được phép đăng nhập SSH vào tài khoản?",
    "options": [
      "/root/.ssh",
      "authorized_keys",
      "PuTTY",
      "public key"
    ],
    "answer": 1,
    "explanation": "authorized_keys: Tệp nào chứa danh sách khóa công khai được phép đăng nhập SSH vào tài khoản."
  },
  {
    "id": 146,
    "section": "TH-03",
    "topic": "chmod 700 /root/.ssh",
    "question": "Muốn chỉ root có quyền truy cập thư mục /root/.ssh, dùng lệnh nào?",
    "options": [
      "private key",
      "authorized_keys",
      "chmod 700 /root/.ssh",
      "ssh -i key user@host"
    ],
    "answer": 2,
    "explanation": "chmod 700 /root/.ssh: chỉ root có quyền truy cập thư mục /root/.ssh, dùng lệnh nào."
  },
  {
    "id": 147,
    "section": "TH-03",
    "topic": "chmod 600 authorized_keys",
    "question": "Muốn chỉ chủ sở hữu được đọc và ghi tệp authorized_keys, dùng lệnh nào?",
    "options": [
      ".ppk",
      "RSA-2048",
      "chmod 700 /root/.ssh",
      "chmod 600 authorized_keys"
    ],
    "answer": 3,
    "explanation": "chmod 600 authorized_keys: chỉ chủ sở hữu được đọc và ghi tệp authorized_keys, dùng lệnh nào."
  },
  {
    "id": 148,
    "section": "TH-03",
    "topic": "/etc/ssh/sshd_config",
    "question": "Tệp nào thường chứa cấu hình của máy chủ OpenSSH trên Ubuntu?",
    "options": [
      "/etc/ssh/sshd_config",
      "public key",
      "/root/.ssh",
      "chmod 600 authorized_keys"
    ],
    "answer": 0,
    "explanation": "/etc/ssh/sshd_config: Tệp nào thường chứa cấu hình của máy chủ OpenSSH trên Ubuntu."
  },
  {
    "id": 149,
    "section": "TH-03",
    "topic": "PermitRootLogin prohibit-password",
    "question": "Giá trị nào của PermitRootLogin cấm root đăng nhập bằng mật khẩu nhưng có thể cho phép khóa công khai?",
    "options": [
      "/etc/ssh/sshd_config",
      "PermitRootLogin prohibit-password",
      "private key",
      "authorized_keys"
    ],
    "answer": 1,
    "explanation": "PermitRootLogin prohibit-password: Giá trị nào của PermitRootLogin cấm root đăng nhập bằng mật khẩu nhưng có thể cho phép khóa công khai."
  },
  {
    "id": 150,
    "section": "TH-03",
    "topic": "systemctl restart ssh",
    "question": "Muốn khởi động lại dịch vụ SSH trên Ubuntu, dùng lệnh nào?",
    "options": [
      "chmod 700 /root/.ssh",
      "PermitRootLogin prohibit-password",
      "systemctl restart ssh",
      "RSA-2048"
    ],
    "answer": 2,
    "explanation": "systemctl restart ssh: khởi động lại dịch vụ SSH trên Ubuntu, dùng lệnh nào."
  },
  {
    "id": 151,
    "section": "TH-03",
    "topic": "setgid",
    "question": "Trong chmod 2770, chữ số 2 ở đầu bật bit quyền đặc biệt nào?",
    "options": [
      "setuid",
      "sticky bit",
      "execute",
      "setgid"
    ],
    "answer": 3,
    "explanation": "setgid: Trong chmod 2770, chữ số 2 ở đầu bật bit quyền đặc biệt nào."
  },
  {
    "id": 152,
    "section": "TH-03",
    "topic": "Nạp môi trường đăng nhập của người dùng đích",
    "question": "Tùy chọn dấu gạch ngang trong su - an có tác dụng gì?",
    "options": [
      "Nạp môi trường đăng nhập của người dùng đích",
      "Chỉ đổi thư mục hiện tại",
      "Khóa mật khẩu người dùng",
      "Xóa tài khoản hiện tại"
    ],
    "answer": 0,
    "explanation": "Nạp môi trường đăng nhập của người dùng đích: Tùy chọn dấu gạch ngang trong su - an có tác dụng gì."
  },
  {
    "id": 153,
    "section": "TH-03",
    "topic": "-aG thêm nhóm và giữ các nhóm phụ cũ; -G thay danh sách nhóm phụ",
    "question": "Điểm khác nhau giữa usermod -aG và usermod -G là gì?",
    "options": [
      "Hai tùy chọn luôn tương đương",
      "-aG thêm nhóm và giữ các nhóm phụ cũ; -G thay danh sách nhóm phụ",
      "-aG đổi nhóm chính; -G khóa mật khẩu",
      "-aG xóa nhóm; -G tạo nhóm"
    ],
    "answer": 1,
    "explanation": "-aG thêm nhóm và giữ các nhóm phụ cũ; -G thay danh sách nhóm phụ: Điểm khác nhau giữa usermod -aG và usermod -G là gì."
  },
  {
    "id": 154,
    "section": "TH-03",
    "topic": "usermod -aG sudo an",
    "question": "Muốn thêm tài khoản an vào nhóm sudo mà không xóa các nhóm phụ cũ, dùng lệnh nào?",
    "options": [
      "setgid",
      "ls -l",
      "usermod -aG sudo an",
      "rwx"
    ],
    "answer": 2,
    "explanation": "usermod -aG sudo an: thêm tài khoản an vào nhóm sudo mà không xóa các nhóm phụ cũ, dùng lệnh nào."
  },
  {
    "id": 155,
    "section": "TH-03",
    "topic": "rwx",
    "question": "Với quyền thư mục 2770, nhóm sở hữu có các quyền gì?",
    "options": [
      "r-x",
      "rw-",
      "---",
      "rwx"
    ],
    "answer": 3,
    "explanation": "rwx: Với quyền thư mục 2770, nhóm sở hữu có các quyền gì."
  },
  {
    "id": 156,
    "section": "TH-03",
    "topic": "600",
    "question": "Tệp authorized_keys thường nên được đặt quyền số nào để chỉ chủ đọc và ghi?",
    "options": [
      "600",
      "777",
      "755",
      "444"
    ],
    "answer": 0,
    "explanation": "600: Tệp authorized_keys thường nên được đặt quyền số nào để chỉ chủ đọc và ghi."
  },
  {
    "id": 157,
    "section": "TH-03",
    "topic": "Khóa riêng giữ ở client; khóa công khai đặt ở server",
    "question": "Trong SSH dùng khóa, cặp khóa riêng và công khai được lưu ở đâu cho đúng?",
    "options": [
      "Không cần giữ bí mật khóa riêng",
      "Khóa riêng giữ ở client; khóa công khai đặt ở server",
      "Cả hai khóa phải công khai trên server",
      "Khóa riêng đặt trong authorized_keys"
    ],
    "answer": 1,
    "explanation": "Khóa riêng giữ ở client; khóa công khai đặt ở server: Trong SSH dùng khóa, cặp khóa riêng và công khai được lưu ở đâu cho đúng."
  },
  {
    "id": 158,
    "section": "TH-04",
    "topic": "echo $SHELL",
    "question": "Muốn xem biến môi trường SHELL, dùng lệnh nào?",
    "options": [
      "chmod +x hello.sh",
      "$USER",
      "echo $SHELL",
      "pwd"
    ],
    "answer": 2,
    "explanation": "echo $SHELL: xem biến môi trường SHELL, dùng lệnh nào."
  },
  {
    "id": 159,
    "section": "TH-04",
    "topic": "ls /home",
    "question": "Muốn liệt kê nội dung thư mục /home, dùng lệnh nào?",
    "options": [
      "nano hello.sh",
      "./hello.sh",
      "$PWD",
      "ls /home"
    ],
    "answer": 3,
    "explanation": "ls /home: liệt kê nội dung thư mục /home, dùng lệnh nào."
  },
  {
    "id": 160,
    "section": "TH-04",
    "topic": "pwd",
    "question": "Muốn xem thư mục đang làm việc trong terminal, dùng lệnh nào?",
    "options": [
      "pwd",
      "#!/bin/bash",
      "name=\"An\"",
      "$HOME"
    ],
    "answer": 0,
    "explanation": "pwd: xem thư mục đang làm việc trong terminal, dùng lệnh nào."
  },
  {
    "id": 161,
    "section": "TH-04",
    "topic": "nano hello.sh",
    "question": "Muốn mở tệp hello.sh để soạn thảo bằng nano, dùng lệnh nào?",
    "options": [
      "$(date)",
      "nano hello.sh",
      "chmod +x hello.sh",
      "$USER"
    ],
    "answer": 1,
    "explanation": "nano hello.sh: mở tệp hello.sh để soạn thảo bằng nano, dùng lệnh nào."
  },
  {
    "id": 162,
    "section": "TH-04",
    "topic": "#!/bin/bash",
    "question": "Dòng đầu nào chỉ định Bash là trình thông dịch của shell script?",
    "options": [
      "$PWD",
      "$1",
      "#!/bin/bash",
      "./hello.sh"
    ],
    "answer": 2,
    "explanation": "#!/bin/bash: Dòng đầu nào chỉ định Bash là trình thông dịch của shell script."
  },
  {
    "id": 163,
    "section": "TH-04",
    "topic": "chmod +x hello.sh",
    "question": "Muốn cấp quyền thực thi cho hello.sh, dùng lệnh nào?",
    "options": [
      "name=\"An\"",
      "$HOME",
      "echo $SHELL",
      "chmod +x hello.sh"
    ],
    "answer": 3,
    "explanation": "chmod +x hello.sh: cấp quyền thực thi cho hello.sh, dùng lệnh nào."
  },
  {
    "id": 164,
    "section": "TH-04",
    "topic": "./hello.sh",
    "question": "Muốn chạy tệp hello.sh nằm trong thư mục hiện tại, dùng lệnh nào?",
    "options": [
      "./hello.sh",
      "$USER",
      "$(date)",
      "ls /home"
    ],
    "answer": 0,
    "explanation": "./hello.sh: chạy tệp hello.sh nằm trong thư mục hiện tại, dùng lệnh nào."
  },
  {
    "id": 165,
    "section": "TH-04",
    "topic": "name=\"An\"",
    "question": "Cú pháp nào gán chuỗi An cho biến shell tên name?",
    "options": [
      "pwd",
      "name=\"An\"",
      "$PWD",
      "$1"
    ],
    "answer": 1,
    "explanation": "name=\"An\": Cú pháp nào gán chuỗi An cho biến shell tên name."
  },
  {
    "id": 166,
    "section": "TH-04",
    "topic": "$USER",
    "question": "Biến môi trường nào thường chứa tên người dùng hiện tại?",
    "options": [
      "echo $SHELL",
      "nano hello.sh",
      "$USER",
      "$HOME"
    ],
    "answer": 2,
    "explanation": "$USER: Biến môi trường nào thường chứa tên người dùng hiện tại."
  },
  {
    "id": 167,
    "section": "TH-04",
    "topic": "$PWD",
    "question": "Biến môi trường nào chứa đường dẫn thư mục làm việc hiện tại?",
    "options": [
      "$(date)",
      "ls /home",
      "#!/bin/bash",
      "$PWD"
    ],
    "answer": 3,
    "explanation": "$PWD: Biến môi trường nào chứa đường dẫn thư mục làm việc hiện tại."
  },
  {
    "id": 168,
    "section": "TH-04",
    "topic": "$HOME",
    "question": "Biến môi trường nào chứa đường dẫn thư mục home?",
    "options": [
      "$HOME",
      "$1",
      "pwd",
      "chmod +x hello.sh"
    ],
    "answer": 0,
    "explanation": "$HOME: Biến môi trường nào chứa đường dẫn thư mục home."
  },
  {
    "id": 169,
    "section": "TH-04",
    "topic": "$(date)",
    "question": "Cú pháp nào thay thế biểu thức bằng kết quả chạy lệnh date?",
    "options": [
      "./hello.sh",
      "$(date)",
      "echo $SHELL",
      "nano hello.sh"
    ],
    "answer": 1,
    "explanation": "$(date): Cú pháp nào thay thế biểu thức bằng kết quả chạy lệnh date."
  },
  {
    "id": 170,
    "section": "TH-04",
    "topic": "$1",
    "question": "Trong shell script, ký hiệu nào truy cập đối số vị trí thứ nhất?",
    "options": [
      "#!/bin/bash",
      "name=\"An\"",
      "$1",
      "ls /home"
    ],
    "answer": 2,
    "explanation": "$1: ký hiệu nào truy cập đối số vị trí thứ nhất."
  },
  {
    "id": 171,
    "section": "TH-04",
    "topic": "if ...; then ...; else ...; fi",
    "question": "Cấu trúc nào biểu diễn rẽ nhánh if/else trong Bash?",
    "options": [
      "if ...; do ...; done",
      "for ...; then ...; fi",
      "case ...; while ...; done",
      "if ...; then ...; else ...; fi"
    ],
    "answer": 3,
    "explanation": "if ...; then ...; else ...; fi: Cấu trúc nào biểu diễn rẽ nhánh if/else trong Bash."
  },
  {
    "id": 172,
    "section": "TH-04",
    "topic": "[ -d \"$src\" ]",
    "question": "Biểu thức kiểm tra nào trả về đúng nếu đường dẫn src là thư mục?",
    "options": [
      "[ -d \"$src\" ]",
      "[ -f \"$src\" ]",
      "if ...; then ...; else ...; fi",
      "ls -l"
    ],
    "answer": 0,
    "explanation": "[ -d \"$src\" ]: Biểu thức kiểm tra nào trả về đúng nếu đường dẫn src là thư mục."
  },
  {
    "id": 173,
    "section": "TH-04",
    "topic": "[ -f \"$src\" ]",
    "question": "Biểu thức kiểm tra nào trả về đúng nếu đường dẫn src là tệp thông thường?",
    "options": [
      "ls -l",
      "[ -f \"$src\" ]",
      "if ...; then ...; else ...; fi",
      "[ -d \"$src\" ]"
    ],
    "answer": 1,
    "explanation": "[ -f \"$src\" ]: Biểu thức kiểm tra nào trả về đúng nếu đường dẫn src là tệp thông thường."
  },
  {
    "id": 174,
    "section": "TH-04",
    "topic": "systemctl status cron",
    "question": "Muốn xem trạng thái dịch vụ cron bằng systemd, dùng lệnh nào?",
    "options": [
      "0 8 * * *",
      "date +%Y%m%d_%H%M",
      "systemctl status cron",
      "crontab -r"
    ],
    "answer": 2,
    "explanation": "systemctl status cron: xem trạng thái dịch vụ cron bằng systemd, dùng lệnh nào."
  },
  {
    "id": 175,
    "section": "TH-04",
    "topic": "crontab -e",
    "question": "Muốn mở trình soạn thảo lịch cron của tài khoản hiện tại, dùng lệnh nào?",
    "options": [
      "* * * * *",
      "phút, giờ, ngày trong tháng, tháng, thứ trong tuần",
      "systemctl status cron",
      "crontab -e"
    ],
    "answer": 3,
    "explanation": "crontab -e: mở trình soạn thảo lịch cron của tài khoản hiện tại, dùng lệnh nào."
  },
  {
    "id": 176,
    "section": "TH-04",
    "topic": "crontab -l",
    "question": "Muốn liệt kê các tác vụ cron đã đặt cho tài khoản hiện tại, dùng lệnh nào?",
    "options": [
      "crontab -l",
      "*/5 * * * *",
      ">> job.log 2>&1",
      "crontab -e"
    ],
    "answer": 0,
    "explanation": "crontab -l: liệt kê các tác vụ cron đã đặt cho tài khoản hiện tại, dùng lệnh nào."
  },
  {
    "id": 177,
    "section": "TH-04",
    "topic": "crontab -r",
    "question": "Muốn xóa toàn bộ crontab của tài khoản hiện tại, dùng lệnh nào?",
    "options": [
      "crontab -l",
      "crontab -r",
      "0 8 * * *",
      "date +%Y%m%d_%H%M"
    ],
    "answer": 1,
    "explanation": "crontab -r: xóa toàn bộ crontab của tài khoản hiện tại, dùng lệnh nào."
  },
  {
    "id": 178,
    "section": "TH-04",
    "topic": "* * * * *",
    "question": "Biểu thức lịch cron nào chạy công việc mỗi phút?",
    "options": [
      "systemctl status cron",
      "crontab -r",
      "* * * * *",
      "phút, giờ, ngày trong tháng, tháng, thứ trong tuần"
    ],
    "answer": 2,
    "explanation": "* * * * *: Biểu thức lịch cron nào chạy công việc mỗi phút."
  },
  {
    "id": 179,
    "section": "TH-04",
    "topic": "*/5 * * * *",
    "question": "Biểu thức lịch cron nào chạy công việc mỗi 5 phút?",
    "options": [
      ">> job.log 2>&1",
      "crontab -e",
      "* * * * *",
      "*/5 * * * *"
    ],
    "answer": 3,
    "explanation": "*/5 * * * *: Biểu thức lịch cron nào chạy công việc mỗi 5 phút."
  },
  {
    "id": 180,
    "section": "TH-04",
    "topic": "0 8 * * *",
    "question": "Biểu thức lịch cron nào chạy công việc mỗi ngày lúc 08:00?",
    "options": [
      "0 8 * * *",
      "date +%Y%m%d_%H%M",
      "crontab -l",
      "*/5 * * * *"
    ],
    "answer": 0,
    "explanation": "0 8 * * *: Biểu thức lịch cron nào chạy công việc mỗi ngày lúc 08:00."
  },
  {
    "id": 181,
    "section": "TH-04",
    "topic": "phút, giờ, ngày trong tháng, tháng, thứ trong tuần",
    "question": "Năm trường thời gian trong crontab theo thứ tự từ trái sang phải là gì?",
    "options": [
      "ngày, tháng, năm, giờ, phút",
      "phút, giờ, ngày trong tháng, tháng, thứ trong tuần",
      "giờ, phút, tháng, ngày, năm",
      "giây, phút, giờ, ngày, tháng"
    ],
    "answer": 1,
    "explanation": "phút, giờ, ngày trong tháng, tháng, thứ trong tuần: Năm trường thời gian trong crontab theo thứ tự từ trái sang phải là gì."
  },
  {
    "id": 182,
    "section": "TH-04",
    "topic": ">> job.log 2>&1",
    "question": "Muốn nối cả đầu ra thường và lỗi vào job.log, dùng cú pháp chuyển hướng nào?",
    "options": [
      "* * * * *",
      "phút, giờ, ngày trong tháng, tháng, thứ trong tuần",
      ">> job.log 2>&1",
      "crontab -e"
    ],
    "answer": 2,
    "explanation": ">> job.log 2>&1: nối cả đầu ra thường và lỗi vào job.log, dùng cú pháp chuyển hướng nào."
  },
  {
    "id": 183,
    "section": "TH-04",
    "topic": "date +%Y%m%d_%H%M",
    "question": "Muốn tạo chuỗi thời gian dạng YYYYMMDD_HHMM, dùng lệnh date nào?",
    "options": [
      "crontab -l",
      "*/5 * * * *",
      ">> job.log 2>&1",
      "date +%Y%m%d_%H%M"
    ],
    "answer": 3,
    "explanation": "date +%Y%m%d_%H%M: tạo chuỗi thời gian dạng YYYYMMDD_HHMM, dùng lệnh date nào."
  },
  {
    "id": 184,
    "section": "TH-04",
    "topic": "src=$1",
    "question": "Trong script, cú pháp nào gán đối số đầu tiên vào biến src?",
    "options": [
      "src=$1",
      "crontab -e",
      "test -d dir",
      "2>&1"
    ],
    "answer": 0,
    "explanation": "src=$1: Trong script, cú pháp nào gán đối số đầu tiên vào biến src."
  },
  {
    "id": 185,
    "section": "TH-04",
    "topic": "mkdir -p \"$HOME/backup\"",
    "question": "Muốn tạo thư mục backup trong home kể cả khi thư mục cha chưa có, dùng lệnh nào?",
    "options": [
      "./backup.sh >> backup.log 2>&1",
      "mkdir -p \"$HOME/backup\"",
      "bash hello.sh",
      "cron"
    ],
    "answer": 1,
    "explanation": "mkdir -p \"$HOME/backup\": tạo thư mục backup trong home kể cả khi thư mục cha chưa có, dùng lệnh nào."
  },
  {
    "id": 186,
    "section": "TH-04",
    "topic": "tar -czf backup.tar.gz \"$src\"",
    "question": "Muốn nén đường dẫn lưu trong biến src thành backup.tar.gz, dùng lệnh nào?",
    "options": [
      "chmod +x",
      "Gỡ gói và cấu hình hệ thống do gói quản lý, không bảo đảm xóa dữ liệu cá nhân trong home",
      "tar -czf backup.tar.gz \"$src\"",
      "test -f file"
    ],
    "answer": 2,
    "explanation": "tar -czf backup.tar.gz \"$src\": nén đường dẫn lưu trong biến src thành backup.tar.gz, dùng lệnh nào."
  },
  {
    "id": 187,
    "section": "TH-04",
    "topic": "if [ -d \"$src\" ]; then",
    "question": "Trong Bash, cú pháp if nào kiểm tra biến src là thư mục trước khi chạy lệnh?",
    "options": [
      "test -d dir",
      "2>&1",
      "src=$1",
      "if [ -d \"$src\" ]; then"
    ],
    "answer": 3,
    "explanation": "if [ -d \"$src\" ]; then: cú pháp if nào kiểm tra biến src là thư mục trước khi chạy lệnh."
  },
  {
    "id": 188,
    "section": "TH-04",
    "topic": "echo hi > job.log",
    "question": "Muốn ghi đè job.log bằng chuỗi hi, dùng lệnh nào?",
    "options": [
      "echo hi > job.log",
      "cron",
      "./backup.sh >> backup.log 2>&1",
      "mkdir -p \"$HOME/backup\""
    ],
    "answer": 0,
    "explanation": "echo hi > job.log: ghi đè job.log bằng chuỗi hi, dùng lệnh nào."
  },
  {
    "id": 189,
    "section": "TH-04",
    "topic": "echo hi >> job.log",
    "question": "Muốn nối thêm chuỗi hi vào cuối job.log, dùng lệnh nào?",
    "options": [
      "tar -czf backup.tar.gz \"$src\"",
      "echo hi >> job.log",
      "chmod +x",
      "Gỡ gói và cấu hình hệ thống do gói quản lý, không bảo đảm xóa dữ liệu cá nhân trong home"
    ],
    "answer": 1,
    "explanation": "echo hi >> job.log: nối thêm chuỗi hi vào cuối job.log, dùng lệnh nào."
  },
  {
    "id": 190,
    "section": "TH-04",
    "topic": "*",
    "question": "Trong một trường thời gian cron, ký hiệu nào đại diện mọi giá trị hợp lệ?",
    "options": [
      "!",
      "@",
      "*",
      "?"
    ],
    "answer": 2,
    "explanation": "*: ký hiệu nào đại diện mọi giá trị hợp lệ."
  },
  {
    "id": 191,
    "section": "TH-04",
    "topic": "*/n",
    "question": "Trong trường phút của cron, mẫu nào biểu thị các mốc cách nhau n phút?",
    "options": [
      "n/*",
      "*n",
      "/n*",
      "*/n"
    ],
    "answer": 3,
    "explanation": "*/n: mẫu nào biểu thị các mốc cách nhau n phút."
  },
  {
    "id": 192,
    "section": "TH-04",
    "topic": "crontab -e",
    "question": "Muốn chỉnh sửa lịch cron thay vì chỉ xem, dùng lệnh nào?",
    "options": [
      "crontab -e",
      "crontab -l",
      "crontab -r",
      "systemctl status cron"
    ],
    "answer": 0,
    "explanation": "crontab -e: chỉnh sửa lịch cron thay vì chỉ xem, dùng lệnh nào."
  },
  {
    "id": 193,
    "section": "TH-04",
    "topic": "bash hello.sh",
    "question": "Muốn chạy hello.sh bằng Bash mà không cần cấp quyền thực thi, dùng lệnh nào?",
    "options": [
      "*",
      "bash hello.sh",
      "src=$1",
      "if [ -d \"$src\" ]; then"
    ],
    "answer": 1,
    "explanation": "bash hello.sh: chạy hello.sh bằng Bash mà không cần cấp quyền thực thi, dùng lệnh nào."
  },
  {
    "id": 194,
    "section": "TH-04",
    "topic": "test -f file",
    "question": "Muốn kiểm tra đường dẫn file có phải tệp thường bằng lệnh test, dùng cú pháp nào?",
    "options": [
      "echo hi > job.log",
      "*/n",
      "test -f file",
      "mkdir -p \"$HOME/backup\""
    ],
    "answer": 2,
    "explanation": "test -f file: kiểm tra đường dẫn file có phải tệp thường bằng lệnh test, dùng cú pháp nào."
  },
  {
    "id": 195,
    "section": "TH-04",
    "topic": "test -d dir",
    "question": "Muốn kiểm tra đường dẫn dir có phải thư mục bằng lệnh test, dùng cú pháp nào?",
    "options": [
      "tar -czf backup.tar.gz \"$src\"",
      "echo hi >> job.log",
      "crontab -e",
      "test -d dir"
    ],
    "answer": 3,
    "explanation": "test -d dir: kiểm tra đường dẫn dir có phải thư mục bằng lệnh test, dùng cú pháp nào."
  },
  {
    "id": 196,
    "section": "TH-04",
    "topic": "cron",
    "question": "Muốn chạy script sao lưu tự động theo lịch định kỳ, nên sử dụng công cụ nào?",
    "options": [
      "cron",
      "nano",
      "ls",
      "grep"
    ],
    "answer": 0,
    "explanation": "cron: chạy script sao lưu tự động theo lịch định kỳ, nên sử dụng công cụ nào."
  },
  {
    "id": 197,
    "section": "TH-04",
    "topic": "chmod +x",
    "question": "Muốn bổ sung quyền execute cho script, dùng lệnh nào?",
    "options": [
      "test -f file",
      "chmod +x",
      "echo hi > job.log",
      "*/n"
    ],
    "answer": 1,
    "explanation": "chmod +x: bổ sung quyền execute cho script, dùng lệnh nào."
  },
  {
    "id": 198,
    "section": "TH-04",
    "topic": "2>&1",
    "question": "Toán tử chuyển hướng nào đưa stderr tới cùng đích hiện tại của stdout?",
    "options": [
      "crontab -e",
      "test -d dir",
      "2>&1",
      "echo hi >> job.log"
    ],
    "answer": 2,
    "explanation": "2>&1: Toán tử chuyển hướng nào đưa stderr tới cùng đích hiện tại của stdout."
  },
  {
    "id": 199,
    "section": "TH-04",
    "topic": "./backup.sh >> backup.log 2>&1",
    "question": "Muốn chạy backup.sh và ghi nối đầu ra thường cùng lỗi vào backup.log, dùng lệnh nào?",
    "options": [
      "*",
      "bash hello.sh",
      "cron",
      "./backup.sh >> backup.log 2>&1"
    ],
    "answer": 3,
    "explanation": "./backup.sh >> backup.log 2>&1: chạy backup.sh và ghi nối đầu ra thường cùng lỗi vào backup.log, dùng lệnh nào."
  },
  {
    "id": 200,
    "section": "TH-01",
    "topic": "Gỡ gói và cấu hình hệ thống do gói quản lý, không bảo đảm xóa dữ liệu cá nhân trong home",
    "question": "Khi dùng apt purge, nhận định nào đúng về tệp cấu hình gói và dữ liệu riêng trong home?",
    "options": [
      "Gỡ gói và cấu hình hệ thống do gói quản lý, không bảo đảm xóa dữ liệu cá nhân trong home",
      "Luôn xóa toàn bộ dữ liệu trong home",
      "Chỉ xóa bộ nhớ đệm APT",
      "Chỉ cập nhật danh sách gói"
    ],
    "answer": 0,
    "explanation": "Gỡ gói và cấu hình hệ thống do gói quản lý, không bảo đảm xóa dữ liệu cá nhân trong home: Khi dùng apt purge, nhận định nào đúng về tệp cấu hình gói và dữ liệu riêng trong home."
  }
];
