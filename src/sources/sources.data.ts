export const osintSources = [
  { id: 1, category: 'gov', name: 'OSTP White House', url: 'whitehouse.gov', region: 'US', status: 'live', lastUpdate: '8 phút', frequency: 'Thời gian thực', signals: 23 },
  { id: 2, category: 'gov', name: 'DARPA News', url: 'darpa.mil', region: 'US', status: 'live', lastUpdate: '12 phút', frequency: '4 giờ', signals: 8 },
  { id: 3, category: 'gov', name: 'NSF Awards', url: 'nsf.gov', region: 'US', status: 'cached', lastUpdate: '2 giờ', frequency: '24 giờ', signals: 45 },
  { id: 4, category: 'gov', name: 'MOST China', url: 'most.gov.cn', region: 'CN', status: 'live', lastUpdate: '25 phút', frequency: '2 giờ', signals: 31 },
  { id: 5, category: 'gov', name: 'CAS Institute', url: 'cas.cn', region: 'CN', status: 'live', lastUpdate: '1 giờ', frequency: '4 giờ', signals: 18 },
  { id: 6, category: 'gov', name: 'MEXT Japan', url: 'mext.go.jp', region: 'JP', status: 'cached', lastUpdate: '3 giờ', frequency: '12 giờ', signals: 12 },
  { id: 7, category: 'gov', name: 'MSIT Korea', url: 'msit.go.kr', region: 'KR', status: 'live', lastUpdate: '45 phút', frequency: '6 giờ', signals: 9 },
  { id: 8, category: 'think_tank', name: 'Belfer Center', url: 'belfer.hks.harvard.edu', region: 'US', status: 'live', lastUpdate: '3 giờ', frequency: '24 giờ', signals: 5 },
  { id: 9, category: 'think_tank', name: 'ASPI CTT', url: 'aspi.org.au', region: 'AU', status: 'live', lastUpdate: '6 giờ', frequency: '24 giờ', signals: 11 },
  { id: 10, category: 'think_tank', name: 'CSIS', url: 'csis.org', region: 'US', status: 'live', lastUpdate: '4 giờ', frequency: '12 giờ', signals: 7 },
  { id: 11, category: 'think_tank', name: 'Brookings', url: 'brookings.edu', region: 'US', status: 'cached', lastUpdate: '8 giờ', frequency: '24 giờ', signals: 4 },
  { id: 12, category: 'think_tank', name: 'RAND Corporation', url: 'rand.org', region: 'US', status: 'live', lastUpdate: '5 giờ', frequency: '24 giờ', signals: 6 },
  { id: 13, category: 'media', name: 'TechCrunch', url: 'techcrunch.com', region: 'US', status: 'live', lastUpdate: '3 phút', frequency: 'Thời gian thực', signals: 124 },
  { id: 14, category: 'media', name: 'TechNode', url: 'technode.com', region: 'CN', status: 'live', lastUpdate: '8 phút', frequency: '30 phút', signals: 67 },
  { id: 15, category: 'media', name: 'SCMP', url: 'scmp.com', region: 'HK', status: 'live', lastUpdate: '15 phút', frequency: '1 giờ', signals: 89 },
  { id: 16, category: 'media', name: 'Nikkei Asia', url: 'asia.nikkei.com', region: 'JP', status: 'live', lastUpdate: '10 phút', frequency: '1 giờ', signals: 52 },
  { id: 17, category: 'media', name: 'arXiv Preprints', url: 'arxiv.org', region: 'Global', status: 'live', lastUpdate: '30 phút', frequency: '2 giờ', signals: 891 },
  { id: 18, category: 'kol', name: 'Sam Altman (@OpenAI)', url: 'x.com/sama', region: 'US', status: 'live', lastUpdate: '5 giờ', frequency: 'Thời gian thực', signals: 3 },
  { id: 19, category: 'kol', name: 'Yann LeCun (@Meta)', url: 'x.com/ylecun', region: 'US', status: 'live', lastUpdate: '2 giờ', frequency: 'Thời gian thực', signals: 5 },
  { id: 20, category: 'kol', name: 'Andrew Ng', url: 'x.com/AndrewYNg', region: 'US', status: 'cached', lastUpdate: '1 ngày', frequency: 'Hàng ngày', signals: 2 },
  { id: 21, category: 'kol', name: 'Robin Li (Baidu)', url: 'weibo.com/robinli', region: 'CN', status: 'live', lastUpdate: '4 giờ', frequency: 'Thời gian thực', signals: 4 },
];

export const signalTiers = [
  { level: 'weak', label: 'Tín hiệu Yếu', color: '#3b82f6', bgColor: 'rgba(59,130,246,0.08)', borderColor: 'rgba(59,130,246,0.2)', sources: ['arXiv / bioRxiv preprints', 'Patent filings', 'Reddit r/MachineLearning', 'GitHub Trending', 'Hacker News'], description: 'Tín hiệu sớm từ cộng đồng nghiên cứu.', count: 341, icon: '📡' },
  { level: 'medium', label: 'Tín hiệu Trung', color: '#f59e0b', bgColor: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.2)', sources: ['VentureBeat / CB Insights', 'Diễn đàn Boao', 'Báo cáo VC', 'LinkedIn', 'Tech conferences'], description: 'Tín hiệu từ thị trường vốn.', count: 127, icon: '🔭' },
  { level: 'strong', label: 'Tín hiệu Mạnh', color: '#f43f5e', bgColor: 'rgba(244,63,94,0.08)', borderColor: 'rgba(244,63,94,0.2)', sources: ['Tuyên bố chính phủ', 'Dự thảo luật', 'Thông cáo báo chí', 'RAND / CSIS'], description: 'Tín hiệu xác nhận từ cơ quan chính phủ.', count: 48, icon: '🚨' },
];

export const socialFeed = [
  { id: 1, platform: 'X', author: 'Sam Altman', handle: '@sama', time: '3h', content: 'The gap between frontier AI and everything else is going to keep increasing.', signal: 'weak', tags: ['AGI', 'AI Frontier'], likes: 45221, rt: 8934 },
  { id: 2, platform: 'LinkedIn', author: 'Jensen Huang', handle: 'NVIDIA CEO', time: '5h', content: 'Physical AI is happening. Robots that can reason, plan, and act.', signal: 'medium', tags: ['Robotics', 'Physical AI'], likes: 32100, rt: 5421 },
  { id: 3, platform: 'Weibo', author: '中科院之声', handle: '@CAS_official', time: '6h', content: '我院量子计算团队完成512量子bit纠错演示', signal: 'strong', tags: ['Lượng tử', 'CAS'], likes: 18934, rt: 3211, translated: 'Nhóm tính toán lượng tử CAS hoàn thành demo sửa lỗi 512 qubit.' },
  { id: 4, platform: 'X', author: 'Yann LeCun', handle: '@ylecun', time: '8h', content: 'Current LLMs will never reach AGI. We need systems that understand the physical world.', signal: 'medium', tags: ['AGI', 'AI Research'], likes: 28431, rt: 7234 },
  { id: 5, platform: 'X', author: 'DARPA', handle: '@DARPA', time: '12h', content: 'DARPA announces $300M IRAD for next-gen semiconductor packaging.', signal: 'strong', tags: ['Bán dẫn', 'DARPA'], likes: 5421, rt: 2134 },
];
