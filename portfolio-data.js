/**
 * Dữ liệu trung tâm của Portfolio Kỹ năng số - Ngành Khoa học dữ liệu.
 * Đã tích hợp đầy đủ hồ sơ cá nhân, nội dung chuyên sâu 6 bài tập và toàn bộ tệp minh chứng (PNG/PDF).
 * Bạn vẫn có thể tùy chỉnh thêm bất cứ lúc nào qua trang "Đẩy tài liệu" (quan-ly.html).
 */
window.DEFAULT_PORTFOLIO_DATA = {
  profile: {
    fullName: "Nguyễn Quốc Khánh",
    tagline: "Sinh viên ngành Khoa học dữ liệu • Đam mê Phân tích dữ liệu, Machine Learning & Đạo đức AI",
    major: "Khoa học dữ liệu (Data Science)",
    school: "Khoa Công nghệ thông tin & Khoa học dữ liệu • Khóa 2026",
    hobbies: [
      "Phân tích dữ liệu thể thao & trực quan hóa biểu đồ",
      "Nghiên cứu AI tạo sinh & tự động hóa quy trình",
      "Đọc sách khoa học, cờ vua và nhiếp ảnh"
    ],
    bio: "Xin chào! Mình là Nguyễn Quốc Khánh, sinh viên theo đuổi chuyên ngành Khoa học dữ liệu. Trong kỷ nguyên dữ liệu lớn và trí tuệ nhân tạo tạo sinh, mình tin rằng năng lực số bài bản — từ tổ chức hệ thống tệp khoa học, truy vấn và thẩm định nguồn tin học thuật, thiết kế câu lệnh AI hiệu quả, cộng tác trực tuyến đến tuân thủ tuyệt đối liêm chính học thuật — chính là nền tảng cốt lõi để trở thành một Data Scientist chuyên nghiệp và đáng tin cậy.",
    learningGoals: [
      "Làm chủ nền tảng Toán xác suất thống kê, Python, SQL và quy trình xử lý dữ liệu sạch (Data Wrangling & EDA).",
      "Rèn luyện năng lực tìm kiếm, đánh giá nguồn tài liệu khoa học từ IEEE, arXiv, ACM theo tiêu chuẩn phản biện học thuật.",
      "Xây dựng thói quen làm việc nhóm minh bạch trên các nền tảng số và ứng dụng AI tạo sinh có kiểm soát, đúng đạo đức."
    ],
    careerDirection: "Mục tiêu trong 2 năm tới là trở thành Data Analyst / Junior Data Scientist có khả năng chuyển hóa dữ liệu thô thành báo cáo trực quan phục vụ ra quyết định chính xác, đồng thời đảm bảo quyền riêng tư và tính minh bạch dữ liệu.",
    portfolioGoals: [
      "Thể hiện hệ thống 6 nhóm kỹ năng số cốt lõi đã hoàn thành gắn với bối cảnh thực tế ngành Khoa học dữ liệu.",
      "Lưu trữ tập trung các sản phẩm học tập, báo cáo PDF và minh chứng trực quan để dễ dàng truy cập, chia sẻ với giảng viên và nhà tuyển dụng.",
      "Khẳng định tinh thần tự học chủ động, tư duy phản biện và cam kết tuân thủ liêm chính học thuật."
    ],
    avatarUrl: "assets/profile/avatar.jpg"
  },

  competencies: [
    { label: "Quản lý tệp & Hệ thống", score: 96 },
    { label: "Khai thác & Đánh giá tin", score: 95 },
    { label: "Prompt Engineering", score: 94 },
    { label: "Hợp tác trực tuyến", score: 92 },
    { label: "Sáng tạo nội dung số", score: 93 },
    { label: "An toàn & Liêm chính AI", score: 98 }
  ],

  exercises: [
    {
      id: 1,
      code: "Bài tập 1 - Bài 1",
      moduleRef: "Mục 1.4: Thao tác cơ bản với tệp tin và thư mục",
      title: "Máy tính và các thiết bị ngoại vi — Tổ chức thư mục & Quy tắc đặt tên tệp",
      shortTitle: "Cấu trúc thư mục & Đặt tên tệp",
      badge: "Tổ chức dữ liệu",
      objective: "Thiết lập cấu trúc thư mục học tập và dự án Khoa học dữ liệu khoa học, logic, dễ mở rộng và xây dựng quy tắc đặt tên tệp nhất quán nhằm tối ưu hóa việc tìm kiếm, bảo toàn dữ liệu gốc và quản lý phiên bản.",
      processSummary: "Phân tách không gian làm việc D:\\DS_Academic_Workspace thành 5 phân vùng theo vòng đời sử dụng (00_Inbox_TamNhan, 01_Mon_Hoc, 02_Du_An_KhoaHocDuLieu, 03_Tai_Lieu_Tham_Khao, 04_Archive_SaoLuu). Trong dự án dữ liệu tách riêng thư mục 01_data_raw (chỉ đọc) với 02_data_processed, kết hợp quy tắc đặt tên chuẩn ngày ISO YYYYMMDD và chiến lược sao lưu 3-2-1.",
      special: {
        folderTree: `📁 DS_Academic_Workspace/
├── 📁 00_Inbox_TamNhan/                # Khu vực tiếp nhận tệp tải về tạm thời (dọn mỗi Chủ nhật)
├── 📁 01_Mon_Hoc/
│   ├── 📁 2026_KyNangSo/
│   │   ├── 20261201_KNS_DeCuongMonHoc_v01.pdf
│   │   ├── 20261215_KNS_BaiTap2_CRAAP_v02.pdf
│   │   └── 20261220_KNS_Portfolio_FINAL.zip
│   └── 📁 2026_ToanThongKe/
├── 📁 02_Du_An_KhoaHocDuLieu/
│   └── 📁 PRJ01_PhanTichDiemSinhVien/
│       ├── 📁 01_data_raw/             # Dữ liệu gốc (Read-only, không chỉnh sửa trực tiếp)
│       ├── 📁 02_data_processed/       # Dữ liệu đã làm sạch
│       ├── 📁 03_notebooks/            # Jupyter Notebooks (EDA_v01.ipynb)
│       └── 📁 04_reports/              # Báo cáo PDF & biểu đồ xuất ra
├── 📁 03_Tai_Lieu_Tham_Khao/           # Bài báo IEEE, arXiv, UNESCO đã phân loại
└── 📁 04_Archive_SaoLuu/               # Đồng bộ Google Drive / OneDrive định kỳ`,
        namingParts: [
          { token: "YYYYMMDD", meaning: "Ngày tạo/cập nhật theo chuẩn ISO giúp File Explorer tự sắp xếp đúng trình tự" },
          { token: "MaMon / DuAn", meaning: "Định danh ngắn gọn ngữ cảnh (VD: KNS, DS101, PRJ01)" },
          { token: "MoTaNgan", meaning: "Viết PascalCase tiếng Việt không dấu, không khoảng trắng" },
          { token: "v01 / FINAL", meaning: "Quản lý phiên bản tường minh, tránh kiểu 'ban_cuoi_real_v2'" }
        ],
        exampleFile: "20261215_KNS_BaiTap2_CRAAP_v02.pdf"
      },
      attachments: [
        {
          title: "Ảnh chụp minh họa cấu trúc thư mục & quy tắc đặt tên tệp",
          type: "image",
          url: "assets/bai-1/cau-truc-thu-muc-minh-hoa.png",
          description: "Mô phỏng cây thư mục DS_Academic_Workspace, giải thích từng thành phần tên tệp và nguyên tắc sao lưu 3-2-1."
        },
        {
          title: "Báo cáo chi tiết Bài 1 — Tổ chức hệ thống tệp tin (PDF)",
          type: "pdf",
          url: "assets/bai-1/bao-cao-bai-1-quan-ly-tep-tin.pdf",
          description: "Bản báo cáo định dạng PDF sẵn sàng in ấn và lưu trữ."
        }
      ]
    },
    {
      id: 2,
      code: "Bài tập 2 - Bài 2",
      moduleRef: "Mục 2.4: Tìm kiếm và đánh giá thông tin học thuật",
      title: "Khai thác dữ liệu và thông tin — Toán tử tìm kiếm nâng cao & Đánh giá nguồn tin",
      shortTitle: "Tìm kiếm học thuật & Thẩm định nguồn",
      badge: "Khai thác thông tin",
      objective: "Vận dụng thuần thục các toán tử tìm kiếm nâng cao để truy xuất đúng các bài báo khoa học uy tín về Chất lượng dữ liệu trong Học máy (Data Quality in Machine Learning) và Đạo đức AI, đồng thời áp dụng bảng chấm điểm CRAAP để loại bỏ nguồn tin kém chất lượng.",
      processSummary: "Xây dựng 2 câu lệnh truy vấn kết hợp ngoặc kép chính xác, toán tử Boolean (AND, OR, -), giới hạn tên miền học thuật (site:arxiv.org, site:ieee.org, site:unesco.org), tiêu đề (intitle:) và định dạng (filetype:pdf). Sau đó thẩm định 4 công trình khoa học thật cùng 1 nguồn blog thiếu uy tín để đối chứng theo thang điểm 50 của khung CRAAP.",
      special: {
        queries: [
          {
            label: "Truy vấn A — Tìm bài báo khảo sát về chất lượng dữ liệu trong Học máy",
            query: "\"data quality\" AND \"machine learning\" AND (\"survey\" OR \"dimensions\") (site:arxiv.org OR site:ieee.org) filetype:pdf",
            note: "Ngoặc kép khóa cụm từ chuyên ngành, OR mở rộng thuật ngữ đồng nghĩa, site: giới hạn kho bài báo phản biện, filetype:pdf lọc tài liệu toàn văn."
          },
          {
            label: "Truy vấn B — Tìm tài liệu hướng dẫn chuẩn mực AI tạo sinh trong giáo dục (loại bỏ blog quảng cáo)",
            query: "intitle:\"generative AI\" AND \"education\" AND \"research\" site:unesco.org -advertisement -blog",
            note: "intitle: yêu cầu từ khóa xuất hiện ở tiêu đề chính; dấu trừ (-) loại trừ trang quảng cáo."
          }
        ],
        craapSources: [
          {
            source: "Zhou et al. (2024). A Survey on Data Quality Dimensions and Tools for ML. arXiv:2406.19614 / IEEE AITest.",
            currency: "10/10",
            relevance: "10/10",
            authority: "9/10",
            accuracy: "10/10",
            purpose: "10/10",
            total: "49/50 — ĐẠT"
          },
          {
            source: "Roh, Y., Heo, G., & Whang, S. E. (2021). A Survey on Data Collection for ML. IEEE TKDE.",
            currency: "8/10",
            relevance: "10/10",
            authority: "10/10",
            accuracy: "10/10",
            purpose: "10/10",
            total: "48/50 — ĐẠT"
          },
          {
            source: "Priestley, M., O'Donnell, F., & Simperl, E. (2023). Data Quality Requirements in ML Pipelines. ACM JDIQ.",
            currency: "9/10",
            relevance: "10/10",
            authority: "10/10",
            accuracy: "10/10",
            purpose: "10/10",
            total: "49/50 — ĐẠT"
          },
          {
            source: "UNESCO (2023). Guidance for generative AI in education and research. DOI: 10.54675/EWZM9535.",
            currency: "9/10",
            relevance: "10/10",
            authority: "10/10",
            accuracy: "10/10",
            purpose: "10/10",
            total: "49/50 — ĐẠT"
          },
          {
            source: "[LOẠI BỎ] Blog SEO vô danh 'Top 10 mẹo AI làm bài tập nhanh' (không tác giả, gắn quảng cáo).",
            currency: "4/10",
            relevance: "5/10",
            authority: "1/10",
            accuracy: "2/10",
            purpose: "2/10",
            total: "14/50 — LOẠI"
          }
        ]
      },
      attachments: [
        {
          title: "Bảng tổng hợp truy vấn nâng cao & kết quả đánh giá CRAAP",
          type: "image",
          url: "assets/bai-2/ket-qua-tim-kiem-hoc-thuat.png",
          description: "Trình bày 2 truy vấn toán tử nâng cao và điểm thẩm định 5 nguồn tài liệu."
        },
        {
          title: "Báo cáo Đánh giá nguồn tin học thuật CRAAP (PDF)",
          type: "pdf",
          url: "assets/bai-2/bang-danh-gia-nguon-tin-craap.pdf",
          description: "Báo cáo chi tiết kiểm chứng nguồn tài liệu IEEE, arXiv, ACM và UNESCO."
        }
      ]
    },
    {
      id: 3,
      code: "Bài tập 2 - Bài 3",
      moduleRef: "Mục 3.4: Viết Prompt hiệu quả cho các tác vụ học tập",
      title: "Tổng quan về trí tuệ nhân tạo — Tối ưu hóa Prompt & So sánh đầu ra",
      shortTitle: "Kỹ thuật Prompt Engineering",
      badge: "Trí tuệ nhân tạo",
      objective: "Làm chủ phương pháp thiết kế Prompt có cấu trúc (khung R-C-T-F-C: Role, Context, Task, Format, Constraints) nhằm nâng cao độ chính xác, tính sư phạm và giá trị ứng dụng của câu trả lời AI trong học tập Khoa học dữ liệu.",
      processSummary: "Thử nghiệm đối chứng trên tác vụ hiểu hiện tượng Overfitting và giải pháp khắc phục. Ở lượt 1, nhập câu hỏi ngắn thông thường và ghi nhận điểm yếu lan man của AI. Ở lượt 2, cấu trúc lại Prompt đủ 5 yếu tố vai trò, ngữ cảnh sinh viên năm nhất, yêu cầu bảng 3 cột và giới hạn dưới 350 từ để đánh giá sự cải thiện.",
      special: {
        beforePrompt: "Giải thích Overfitting trong Machine Learning là gì và làm sao để tránh?",
        beforeOutput: "Đầu ra ban đầu dài ~600 chữ theo kiểu định nghĩa sách giáo khoa khô khan, dùng thuật ngữ toán cao cấp (VC-dimension, bias-variance tradeoff), thiếu ví dụ gần gũi và không sắp xếp bảng so sánh nên khó ôn tập (đánh giá 5.5/10).",
        afterPrompt: `[Role] Bạn là giảng viên Khoa học dữ liệu hướng dẫn sinh viên năm nhất.
[Context] Người học mới biết Python cơ bản và hồi quy tuyến tính, dễ nhầm Underfitting và Overfitting.
[Task] Giải thích Overfitting bằng ví dụ đời thường, sau đó so sánh 4 phương pháp khắc phục: Cross-validation, Regularization, Thêm dữ liệu, Giảm độ phức tạp mô hình.
[Format] Trình bày dạng bảng 3 cột: Phương pháp | Nguyên lý | Khi nào dùng.
[Constraints] Dưới 350 từ, không dùng công thức toán cao cấp.`,
        afterOutput: "Đầu ra cải tiến cô đọng đúng 290 từ, đưa ví dụ ẩn dụ sát thực tế ('học vẹt bộ đề thi thử nên điểm nhà cao nhưng thi thật lại lúng túng'), xuất bảng 3 cột rõ ràng và giúp giảm 60% thời gian đọc hiểu (đánh giá 9.5/10)."
      },
      attachments: [
        {
          title: "Biểu đồ so sánh trực quan Prompt Ban đầu vs Prompt Cải tiến (RCTFC)",
          type: "image",
          url: "assets/bai-3/so-sanh-prompt-rctfc.png",
          description: "Đối chiếu từng thành phần câu lệnh và chất lượng kết quả AI trả về."
        },
        {
          title: "Báo cáo Thực nghiệm tối ưu hóa Prompt học tập (PDF)",
          type: "pdf",
          url: "assets/bai-3/bao-cao-toi-uu-prompt-bai-3.pdf",
          description: "Tài liệu lưu trữ kết quả thử nghiệm đối chứng Prompt Engineering."
        }
      ]
    },
    {
      id: 4,
      code: "Bài tập 3 - Bài 4",
      moduleRef: "Mục 4.4: Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
      title: "Giao tiếp và hợp tác trong môi trường số — Quản lý dự án nhóm trực tuyến",
      shortTitle: "Quản lý & Cộng tác trực tuyến",
      badge: "Cộng tác số",
      objective: "Thiết lập và vận hành hiệu quả hệ sinh thái công cụ cộng tác trực tuyến cho dự án nhóm Khoa học dữ liệu (Notion/Trello, Google Docs/Drive, GitHub, Google Meet) với phân công trách nhiệm minh bạch và kiểm soát chất lượng chéo.",
      processSummary: "Áp dụng cho dự án nhóm DataVision ('Phân tích yếu tố ảnh hưởng đến kết quả học tập sinh viên'). Thiết kế bảng Kanban 4 cột (Cần làm — Đang thực hiện — Chờ duyệt — Đã hoàn thành), quy định 1 người phụ trách chính cho mỗi thẻ công việc, nhịp họp 15 phút 2 lần/tuần và quy trình đọc chéo (Peer Review) trước khi hoàn thành.",
      special: {
        tools: ["Notion / Trello (Bảng Kanban tiến độ)", "Google Drive & Docs (Soạn thảo đồng thời)", "GitHub (Quản lý mã nguồn Python & Pull Request)", "Google Meet (Họp nhanh 2 buổi/tuần)"],
        workflowRules: [
          "Mỗi thẻ công việc đều gắn rõ Người phụ trách (Owner), nhãn chuyên môn (Python/Charts/Docs/QA) và hạn hoàn thành.",
          "Soạn thảo văn bản chung trên Google Docs bật chế độ Suggesting để lưu dấu vết góp ý, không xóa đè ý tưởng của bạn khác.",
          "Mọi file code hoặc báo cáo trước khi sang cột Hoàn thành đều phải qua bước Chờ duyệt (Peer Review) kiểm tra chéo dữ liệu."
        ],
        kanban: {
          todo: ["Hoàn thiện Slide thuyết trình cuối kỳ (Minh Anh)", "Kiểm tra chéo nguồn trích dẫn APA 7 (Quốc Khánh)"],
          doing: ["Làm sạch giá trị thiếu & ngoại lai EDA (Quốc Khánh)", "Vẽ biểu đồ tương quan Matplotlib (Hoàng Nam)", "Viết nhận xét mô hình hồi quy (Thu Hà)"],
          done: ["Tạo Google Drive & phân quyền (Quốc Khánh)", "Ký Team Charter & ma trận RACI (Cả nhóm)", "Thu thập & ẩn danh dữ liệu khảo sát (Hoàng Nam)"]
        }
      },
      attachments: [
        {
          title: "Minh chứng bảng Kanban quản lý dự án nhóm & quy tắc phối hợp",
          type: "image",
          url: "assets/bai-4/bang-kanban-nhom-truc-tuyen.png",
          description: "Bảng 4 cột theo dõi tiến độ nhóm DataVision kèm phân công phụ trách và hạn chót."
        },
        {
          title: "Kế hoạch & Minh chứng hợp tác nhóm trực tuyến (PDF)",
          type: "pdf",
          url: "assets/bai-4/ke-hoach-va-minh-chung-hop-tac-nhom.pdf",
          description: "Hồ sơ điều phối dự án nhóm, quy tắc giao tiếp số và quy trình duyệt chéo."
        }
      ]
    },
    {
      id: 5,
      code: "Bài tập 2 - Bài 5",
      moduleRef: "Mục 5.4: Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
      title: "Sáng tạo nội dung số — Thiết kế Infographic chuyên đề có hỗ trợ AI",
      shortTitle: "Sáng tạo nội dung với AI",
      badge: "Nội dung số",
      objective: "Kết hợp AI tạo sinh (Generative AI) và năng lực biên tập thiết kế của con người để tạo ra sản phẩm Infographic giáo dục hoàn chỉnh cho sinh viên ngành Khoa học dữ liệu: '5 Bước Xử Lý Dữ Liệu Sạch Cho Người Mới Bắt Đầu'.",
      processSummary: "Dùng AI tạo hình ảnh minh họa ẩn dụ (không chữ để tránh lỗi chính tả) với tông màu Cobalt/Teal đặc trưng của ngành dữ liệu; đồng thời tự nghiên cứu giáo trình để viết lại toàn bộ nội dung 5 bước chuẩn xác thuật ngữ (Snapshot, MCAR/MAR, ISO YYYY-MM-DD, IQR/Boxplot, Data Lineage) và trình bày hoàn chỉnh thành Infographic kèm phần khai báo minh bạch tỷ lệ đóng góp.",
      special: {
        productType: "Infographic Giáo dục Khoa học dữ liệu & Ảnh minh họa AI tạo sinh",
        aiToolsUsed: "AI Image Generator (tạo ảnh minh họa nền nghệ thuật) + Trợ lý AI gợi ý khung cấu trúc 5 bước",
        humanInTheLoop: "Con người chủ trì 70%: xác định mục tiêu độc giả, tự viết và kiểm chứng thuật ngữ tiếng Việt (MCAR/MAR, Boxplot, Data Lineage), thiết kế bố cục tương phản và gắn khai báo minh bạch phần AI hỗ trợ."
      },
      attachments: [
        {
          title: "Sản phẩm hoàn thiện: Infographic 5 Bước Xử Lý Dữ Liệu Sạch",
          type: "image",
          url: "assets/bai-5/infographic-ai-co-trach-nhiem.png",
          description: "Infographic hoàn chỉnh kết hợp hình minh họa AI và nội dung chuyên môn do sinh viên biên tập."
        },
        {
          title: "Ảnh minh họa gốc tạo bởi AI (Raw AI Visual Cover)",
          type: "image",
          url: "assets/bai-5/ai-visual-cover.jpg",
          description: "Minh họa khái niệm 'Data Science & Responsible AI' được tạo từ prompt thiết kế riêng."
        },
        {
          title: "Hồ sơ Sản phẩm nội dung số Bài 5 (PDF)",
          type: "pdf",
          url: "assets/bai-5/san-pham-noi-dung-so-bai-5.pdf",
          description: "Bản PDF chất lượng cao dùng để trình chiếu hoặc nộp trực tiếp."
        }
      ]
    },
    {
      id: 6,
      code: "Bài tập 4 - Bài 6",
      moduleRef: "Mục 6.4: Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
      title: "An toàn và liêm chính học thuật trong môi trường số — Bộ nguyên tắc sử dụng AI",
      shortTitle: "Liêm chính & Đạo đức AI",
      badge: "Liêm chính học thuật",
      objective: "Tổng hợp các khuyến nghị quốc tế về đạo đức AI trong giáo dục (UNESCO, 2023) và chuẩn mực liêm chính học thuật để ban hành Bộ 6 Nguyên tắc Cá nhân khi sử dụng AI trong học tập và nghiên cứu Khoa học dữ liệu.",
      processSummary: "Đối chiếu các rủi ro học thuật trong kỷ nguyên AI (ảo giác tài liệu tham khảo, đạo văn vô thức, rò rỉ dữ liệu nhạy cảm khi dán vào chatbot, xói mòn tư duy phản biện). Từ đó xây dựng 6 nguyên tắc cam kết thực hành nghiêm ngặt xuyên suốt từ việc ghi chú nguồn ảnh, kiểm chứng DOI thật cho tới chịu trách nhiệm cuối cùng trước giảng viên.",
      special: {
        charter: [
          {
            title: "1. Minh bạch & Khai báo đầy đủ",
            desc: "Luôn ghi rõ công cụ AI đã sử dụng, mục đích hỗ trợ (gợi ý dàn ý, sửa ngữ pháp, minh họa) và không nhận sản phẩm thô của AI là công sức hoàn toàn của bản thân."
          },
          {
            title: "2. Kiểm chứng sự thật (Fact-check)",
            desc: "Mọi trích dẫn, DOI, số liệu thống kê hay đoạn mã do AI sinh ra đều phải được chạy thử hoặc đối chiếu lại từ nguồn gốc uy tín (IEEE, arXiv, ACM, sách chuyên khảo)."
          },
          {
            title: "3. Bảo mật dữ liệu & Quyền riêng tư",
            desc: "Tuyệt đối không tải dữ liệu nhạy cảm, thông tin cá nhân của người tham gia khảo sát, mật khẩu API hay dữ liệu nghiên cứu chưa công bố lên chatbot AI công cộng."
          },
          {
            title: "4. Tôn trọng bản quyền & Chống đạo văn",
            desc: "Trích dẫn đúng chuẩn APA 7th / IEEE cho mọi ý tưởng tham khảo; không dùng AI viết hộ bài luận hay sao chép trái phép tác phẩm của tác giả khác."
          },
          {
            title: "5. Giữ vững tư duy phản biện",
            desc: "Xem AI như trợ lý phản biện mở rộng góc nhìn, không phụ thuộc thụ động. Người học phải tự hiểu bản chất thuật toán và tự bảo vệ lập luận của mình."
          },
          {
            title: "6. Trách nhiệm giải trình cuối cùng",
            desc: "Cá nhân người thực hiện chịu trách nhiệm 100% trước giảng viên và cộng đồng khoa học về độ chính xác, tính khách quan và đạo đức của sản phẩm cuối cùng."
          }
        ],
        references: [
          "UNESCO (2023). Guidance for generative AI in education and research (Miao, F., & Holmes, W.). ISBN 978-92-3-100612-8. https://doi.org/10.54675/EWZM9535",
          "Zhou, Y., et al. (2024). A Survey on Data Quality Dimensions and Tools for Machine Learning. arXiv:2406.19614.",
          "Priestley, M., O'Donnell, F., & Simperl, E. (2023). A Survey of Data Quality Requirements That Matter in ML Development Pipelines. ACM Journal of Data and Information Quality."
        ]
      },
      attachments: [
        {
          title: "Poster Bộ 6 Nguyên tắc Cá nhân về Sử dụng AI Có Trách nhiệm",
          type: "image",
          url: "assets/bai-6/bo-nguyen-tac-ai-co-trach-nhiem.png",
          description: "Tổng hợp 6 nguyên tắc cốt lõi kèm trích dẫn chuẩn APA 7th từ UNESCO (2023) & arXiv."
        },
        {
          title: "Tuyên bố Liêm chính Học thuật & Đạo đức AI (PDF)",
          type: "pdf",
          url: "assets/bai-6/tuyen-bo-liem-chinh-ai-bai-6.pdf",
          description: "Bản PDF hoàn chỉnh của bộ nguyên tắc và nguồn tham khảo đã kiểm chứng."
        }
      ]
    }
  ],

  reflection: {
    experience: "Việc biên tập và hệ thống hóa lại 6 bài tập thành phần lên một website Portfolio thống nhất là trải nghiệm học tập rất giá trị. Thay vì làm từng bài tập riêng lẻ rồi để rải rác trên máy, mình đã nhìn thấy bức tranh tổng thể về cách các kỹ năng số kết nối chặt chẽ với nhau trong thực tiễn ngành Khoa học dữ liệu: tổ chức tệp gọn gàng giúp giữ sạch dữ liệu gốc; truy vấn toán tử và chấm điểm CRAAP giúp sàng lọc đúng tài liệu khoa học; viết prompt chuẩn RCTFC giúp tăng tốc tự học; làm việc nhóm qua Kanban giúp đồng bộ tiến độ; và bộ nguyên tắc sử dụng AI có trách nhiệm giữ vững chuẩn mực liêm chính học thuật.",
    keyLearnings: [
      "Tư duy tổ chức dữ liệu & quản lý phiên bản: Tách biệt tuyệt đối dữ liệu thô (data_raw) với dữ liệu xử lý và áp dụng quy tắc đặt tên chuẩn ngày ISO.",
      "Năng lực thẩm định thông tin khoa học: Kết hợp truy vấn Boolean nâng cao trên IEEE/arXiv/ACM với thang đánh giá nguồn tin CRAAP 50 điểm.",
      "Kỹ thuật Prompt Engineering (RCTFC): Chủ động điều khiển vai trò, ngữ cảnh, định dạng và ràng buộc để AI tạo đầu ra chất lượng cao.",
      "Kỹ năng cộng tác số minh bạch: Phối hợp đa công cụ (Notion/Trello, Google Docs, GitHub) kèm cơ chế đọc chéo Peer Review.",
      "Ý thức đạo đức nghề nghiệp & Liêm chính AI: Luôn khai báo minh bạch vai trò hỗ trợ của AI, bảo mật dữ liệu và tự chịu trách nhiệm về mọi trích dẫn."
    ],
    proudestPoints: "Điều mình tâm đắc nhất là không chỉ hoàn thành nội dung văn bản mà còn xây dựng được một website Portfolio chuyên nghiệp, có giao diện Sáng/Tối hiện đại, biểu đồ Radar năng lực, các minh họa trực quan (sơ đồ cây thư mục, bảng CRAAP, đối chứng Prompt Trước/Sau, bảng Kanban nhóm, Infographic đồng sáng tạo với AI) cùng đầy đủ tệp PDF báo cáo đính kèm cho cả 6 bài tập.",
    challenges: "Thử thách lớn nhất là phải kiểm chứng lại từng chi tiết học thuật (tên tác giả, năm xuất bản, mã arXiv/DOI thật) và cân bằng tỷ lệ giữa việc tận dụng AI hỗ trợ tạo minh họa với công sức tự biên tập, thiết kế bố cục thủ công sao cho mọi thông tin đều trung thực, chính xác và không rơi vào lỗi lệ thuộc AI.",
    futurePlan: "Sau học phần này, mình sẽ tiếp tục duy trì cấu trúc DS_Academic_Workspace và phát triển website Portfolio này thành nơi trưng bày các dự án phân tích dữ liệu Python/SQL, dashboard trực quan hóa và mô hình học máy thực tế trong suốt những năm đại học."
  }
};
