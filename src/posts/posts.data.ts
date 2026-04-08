const getGenericAnalysis = (customOptions?) => ({
  vietnamImportance: 'Sự kiện này tác động trực tiếp đến định hướng vĩ mô và chiến lược phát triển công nghệ cao (AI, Bán dẫn) của Việt Nam.',
  coreEvents: { verified: 'Tin tức đã được xác nhận thông qua các báo cáo chính thống.', socialPrediction: 'Các cộng đồng phân tích dự đoán sẽ có chuyển biến mạnh về dòng vốn FDI.' },
  causeEvaluation: 'Bắt nguồn từ cuộc đua công nghệ toàn cầu và nỗ lực kìm hãm đối thủ cạnh tranh.',
  resolution57Link: 'Gắn kết với các nhóm nhiệm vụ KHCN trọng tâm. Tạo dư địa lớn để áp dụng các cơ chế Sandbox.',
  actionOptions: customOptions || ['Kiến nghị Chính phủ rà soát luật đầu tư.', 'Thiết lập quỹ VC mới.', 'Thay đổi chính sách mua sắm công.'],
});

export const POSTS = [
  { id: 1, source: 'Reuters', sourceType: 'web', pubTime: '8 phút trước', sentiment: 'negative', signalLevel: 'strong', title: 'Mỹ bổ sung 27 công ty bán dẫn Trung Quốc vào Entity List, bao gồm nhà sản xuất chip tiên tiến CXMT', tags: ['Bán dẫn', 'Xuất khẩu'], likes: 120, comments: 12, shares: 5, content: 'Bộ Thương mại Hoa Kỳ (BIS) vừa công bố lệnh trừng phạt mới...', strategicAnalysis: { vietnamImportance: 'Mở ra cơ hội lớn để Việt Nam thu hút làn sóng dịch chuyển FDI.', coreEvents: { verified: 'BIS thêm 27 thực thể bản địa TQ vào danh sách đen.', socialPrediction: 'Giới quan sát dự báo Bắc Kinh sẽ trả đũa.' }, causeEvaluation: 'Nỗ lực kìm hãm phát triển chip nhớ nội địa TQ.', resolution57Link: 'Phù hợp với mục tiêu NQ57 về vị thế bán dẫn.', actionOptions: ['Ưu đãi thuế 0% 10 năm cho OSAT.', 'Quỹ Co-investment cho kỹ sư IC Design.', 'Đẩy nhanh GPMB tại các KCN CNC.'] } },
  { id: 2, source: 'TechCrunch', sourceType: 'web', pubTime: '25 phút trước', sentiment: 'positive', signalLevel: 'medium', title: 'Samsung xác nhận đầu tư $3.5 tỷ vào nhà máy HBM4 tại Thái Nguyên', tags: ['FDI', 'Việt Nam'], likes: 245, comments: 34, shares: 18, content: 'Samsung Electronics đã chính thức thông báo kế hoạch mở rộng đầu tư...', strategicAnalysis: getGenericAnalysis() },
  { id: 3, source: 'European Commission', sourceType: 'gov', pubTime: '2 giờ trước', sentiment: 'neutral', signalLevel: 'strong', title: 'EU AI Act Tier 4 chính thức có hiệu lực từ 02/08', tags: ['AI Policy', 'EU', 'ASEAN'], likes: 45, comments: 8, shares: 12, content: 'Đạo luật Trí tuệ Nhân tạo của EU đã bước sang giai đoạn thực thi...', strategicAnalysis: getGenericAnalysis() },
  { id: 4, source: 'Nikkei Asia', sourceType: 'web', pubTime: '3 giờ trước', sentiment: 'positive', signalLevel: 'medium', title: 'Nhật Bản tăng gấp đôi ngân sách quantum research lên ¥200 tỷ cho FY2026', tags: ['Lượng tử', 'Nhật Bản'], likes: 112, comments: 15, shares: 28, content: 'Chính phủ Nhật Bản phê duyệt kế hoạch ngân sách bổ sung...', strategicAnalysis: getGenericAnalysis() },
  { id: 5, source: 'arXiv', sourceType: 'research', pubTime: '4 giờ trước', sentiment: 'neutral', signalLevel: 'weak', title: 'SeaLLM-v3: Large Language Models for Southeast Asian Languages', tags: ['NLP', 'AI', 'Tiếng Việt'], likes: 89, comments: 5, shares: 20, content: 'SeaLLM-v3 vượt trội GPT-4o trong NLP tiếng Việt...', strategicAnalysis: getGenericAnalysis() },
  { id: 6, source: 'Bloomberg', sourceType: 'web', pubTime: '5 giờ trước', sentiment: 'positive', signalLevel: 'medium', title: 'Sequoia Capital SEA công bố fund $3B: 60% vào AI infrastructure', tags: ['Đầu tư', 'VC', 'AI'], likes: 389, comments: 61, shares: 94, content: 'Quỹ Sequoia Capital SEA hoàn tất huy động 3 tỷ USD...', strategicAnalysis: getGenericAnalysis() },
  { id: 7, source: 'TechNode', sourceType: 'web', pubTime: '6 giờ trước', sentiment: 'neutral', signalLevel: 'strong', title: 'CATL công bố cell sodium-ion 200Wh/kg — kỷ lục mới', tags: ['Pin', 'Năng lượng', 'Trung Quốc'], likes: 521, comments: 78, shares: 145, content: 'CATL giới thiệu pin sodium-ion mới mật độ 200Wh/kg...', strategicAnalysis: getGenericAnalysis() },
  { id: 8, source: 'MEXT Japan', sourceType: 'gov', pubTime: '8 giờ trước', sentiment: 'neutral', signalLevel: 'medium', title: 'MEXT công bố 14 trường đại học mở chương trình bán dẫn', tags: ['Bán dẫn', 'Nhân lực'], likes: 156, comments: 22, shares: 31, content: 'Bộ Giáo dục Nhật Bản lựa chọn 14 đại học...', strategicAnalysis: getGenericAnalysis() },
  { id: 9, source: 'X/@sama', sourceType: 'social', pubTime: '10 giờ trước', sentiment: 'neutral', signalLevel: 'weak', title: '"The gap between frontier AI and everything else is going to keep increasing." — Sam Altman', tags: ['AI', 'AGI', 'KOL'], likes: 45221, comments: 3847, shares: 8934, content: 'CEO OpenAI nhận định khoảng cách giữa frontier AI và phần còn lại...', strategicAnalysis: getGenericAnalysis() },
  { id: 10, source: 'VGP Vietnam', sourceType: 'gov', pubTime: '12 giờ trước', sentiment: 'positive', signalLevel: 'medium', title: 'Chính phủ Việt Nam phê duyệt đề án 10,000 kỹ sư bán dẫn đến 2030', tags: ['Việt Nam', 'Bán dẫn', 'Nhân lực'], likes: 188, comments: 42, shares: 67, content: 'Thủ tướng ký quyết định phê duyệt đề án nhân lực bán dẫn...', strategicAnalysis: getGenericAnalysis() },
  { id: 11, source: 'RAND Corporation', sourceType: 'think_tank', pubTime: '14 giờ trước', sentiment: 'negative', signalLevel: 'medium', title: 'RAND Report: "The Semiconductor Dependency Trap" — ASEAN at risk', tags: ['Bán dẫn', 'Rủi ro', 'ASEAN'], likes: 310, comments: 55, shares: 89, content: 'Báo cáo RAND cảnh báo bẫy phụ thuộc bán dẫn...', strategicAnalysis: getGenericAnalysis() },
  { id: 12, source: 'GitHub Trending', sourceType: 'tech', pubTime: '16 giờ trước', sentiment: 'neutral', signalLevel: 'weak', title: 'Open-source deepfake detection model — 98.2% accuracy', tags: ['Deepfake', 'Open Source'], likes: 2891, comments: 234, shares: 567, content: 'Dự án mã nguồn mở phát hiện deepfake...', strategicAnalysis: getGenericAnalysis() },
  { id: 13, source: 'Xinhua', sourceType: 'gov', pubTime: '6 giờ trước', sentiment: 'neutral', signalLevel: 'medium', title: 'CAS ra mắt máy tính lượng tử 512-qubit prototype', tags: ['Lượng tử', 'Trung Quốc'], likes: 312, comments: 45, shares: 12, content: 'Đột phá mới từ CAS về điện toán lượng tử...', strategicAnalysis: getGenericAnalysis() },
  { id: 14, source: 'MAS.gov.sg', sourceType: 'gov', pubTime: '18 giờ trước', sentiment: 'positive', signalLevel: 'weak', title: 'Singapore công bố bộ khung quản trị AI cho tài chính ngân hàng', tags: ['AI Policy', 'Singapore'], likes: 120, comments: 18, shares: 5, content: 'MAS cập nhật hướng dẫn AI trong tài chính...', strategicAnalysis: getGenericAnalysis() },
  { id: 15, source: 'ASPI', sourceType: 'think_tank', pubTime: '2 giờ trước', sentiment: 'negative', signalLevel: 'strong', title: 'ASPI phát hiện tuyến vận chuyển chip lậu quy mô lớn hướng tới Nga', tags: ['Bán dẫn', 'Rủi ro'], likes: 890, comments: 124, shares: 210, content: 'Báo cáo ASPI vạch trần mạng lưới chip lậu...', strategicAnalysis: getGenericAnalysis() },
  { id: 16, source: 'DeepMind Blog', sourceType: 'research', pubTime: '4 giờ trước', sentiment: 'positive', signalLevel: 'weak', title: 'AlphaFold4: Đột phá dự đoán cấu trúc protein đa bào', tags: ['AI', 'Research', 'Y sinh'], likes: 12400, comments: 560, shares: 1200, content: 'AlphaFold4 mở rộng khả năng dự đoán sinh học...', strategicAnalysis: getGenericAnalysis() },
];

export const SENTIMENT_CONFIG = {
  positive: { color: '#22d3a0', bg: 'rgba(34,211,160,0.1)', label: 'Tích cực', icon: '😊' },
  negative: { color: '#f43f5e', bg: 'rgba(244,63,94,0.1)', label: 'Tiêu cực', icon: '😟' },
  neutral: { color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', label: 'Trung tính', icon: '😐' },
};

export const SIGNAL_CONFIG = {
  strong: { color: '#f43f5e', label: 'Mạnh' },
  medium: { color: '#f59e0b', label: 'Trung' },
  weak: { color: '#3b82f6', label: 'Yếu' },
};

export const SOURCE_TYPE_ICON = { web: '🌐', gov: '🏛️', research: '🔬', social: '💬', think_tank: '📚', tech: '💻' };
