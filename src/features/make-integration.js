// Intégration Make pour l'envoi des données

export class MakeIntegration {
  constructor(config) {
    this.config = config;
    this.webhookUrl = config.integrations.make.webhookUrl;
    this.enabled = config.integrations.make.enabled;
  }

  async sendData(data) {
    if (!this.enabled || !this.webhookUrl) {
      console.log('Make integration is disabled or webhook URL not configured');
      return { success: false, message: 'Make integration not configured' };
    }

    try {
      const payload = {
        email: data.responses.email,
        activity: data.responses.activity,
        painPoints: data.responses.painPoints,
        tools: data.responses.tools,
        timeWasted: data.responses.timeWasted,
        diagnostic: data.diagnostic,
        timestamp: data.timestamp
      };

      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return { success: true, message: 'Data sent to Make successfully' };
    } catch (error) {
      console.error('Error sending data to Make:', error);
      return { success: false, message: error.message };
    }
  }

  async sendEmail(to, subject, html) {
    if (!this.enabled || !this.webhookUrl) {
      console.log('Make integration is disabled');
      return { success: false };
    }

    try {
      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'send_email',
          to,
          subject,
          html
        })
      });

      return { success: response.ok };
    } catch (error) {
      console.error('Error sending email:', error);
      return { success: false };
    }
  }

  validateWebhookUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}
