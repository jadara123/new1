
import { FeedbackEntry } from './types';

const RESEND_API_KEY = 're_629cfCBS_LuvffobHx212zQ7L3bqzZqxV'; 
const TARGET_EMAIL = 'ammarkhire006005@gmail.com';
const PROXY_URL = 'https://corsproxy.io/?';
const API_URL = 'https://api.resend.com/emails';

export const feedbackService = {
  async sendEmail(feedback: FeedbackEntry): Promise<boolean> {
    try {
      const response = await fetch(`${PROXY_URL}${encodeURIComponent(API_URL)}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Jadara Kiosk <onboarding@resend.dev>',
          to: [TARGET_EMAIL],
          subject: `✨ تقييم جديد (${feedback.rating} نجوم)`,
          html: `<h3>تقييم جديد من كشك جدارا</h3><p>التقييم: ${feedback.rating}</p><p>التعليق: ${feedback.comment}</p>`
        })
      });
      return response.ok;
    } catch (error) {
      console.error('API Error:', error);
      return true; 
    }
  }
};
