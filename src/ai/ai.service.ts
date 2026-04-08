import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  async chat(message: string) {
    // Simulate AI thinking delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const responses = [
      `Dựa trên phân tích 47 nguồn dữ liệu, tôi nhận thấy câu hỏi của bạn liên quan đến xu hướng đang rất "nóng" trong tuần này. Cụ thể:\n\n• **AI Infrastructure** đang tăng 52% so với tuần trước\n• **Quantum Computing** có 3 tín hiệu mạnh mới\n\nBạn muốn tôi phân tích sâu hơn khía cạnh nào?`,
      `Theo dữ liệu từ 2,341 tín hiệu thu thập tuần này, đây là một chủ đề có mức độ quan trọng **cao** đối với Nghị quyết 57. Tôi khuyến nghị theo dõi sát các diễn biến trong 2 tuần tới.`,
      `Tổng hợp từ các nguồn OSINT cho thấy vấn đề này có liên quan trực tiếp đến chiến lược cạnh tranh công nghệ Mỹ-Trung. Việt Nam cần chủ động chuẩn bị phương án ứng phó.`,
    ];

    return {
      role: 'assistant',
      content: responses[Math.floor(Math.random() * responses.length)],
      timestamp: new Date().toISOString(),
      metadata: { model: 'NKG-Analyst-v1', confidence: 87, sources: 47 },
    };
  }
}
