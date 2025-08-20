import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable not set. Email functionality will be disabled.");
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface ContactData {
  fullName: string;
  whatsapp: string;
  email: string;
  selectedPackage: string;
}

export async function sendContactNotification(contactData: ContactData): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.error('SendGrid API key not configured');
    return false;
  }

  try {
    const whatsappLink = `https://wa.me/213671909141?text=New%20client%20inquiry%0AName:%20${encodeURIComponent(contactData.fullName)}%0APackage:%20${encodeURIComponent(contactData.selectedPackage)}%0AWhatsApp:%20${encodeURIComponent(contactData.whatsapp)}%0AEmail:%20${encodeURIComponent(contactData.email)}`;

    const emailContent = `
New Client Inquiry - Vibecoding

Client Details:
- Full Name: ${contactData.fullName}
- Selected Package: ${contactData.selectedPackage}
- WhatsApp: ${contactData.whatsapp}
- Email: ${contactData.email}

You can contact them directly via:
- WhatsApp: ${contactData.whatsapp}
- Email: ${contactData.email}

Quick WhatsApp Link: ${whatsappLink}

---
Sent from Vibecoding Contact Form
    `.trim();

    await mailService.send({
      to: 'yosokicyn@gmail.com',
      from: 'yosokicyn@gmail.com', // Using your verified email address
      subject: `New Client Inquiry - ${contactData.selectedPackage}`,
      text: emailContent,
      html: emailContent.replace(/\n/g, '<br>'),
    });

    console.log('Contact notification sent successfully');
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}