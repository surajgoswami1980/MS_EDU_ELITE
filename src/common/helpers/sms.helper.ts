// src/common/helpers/sms.helper.ts
import axios from 'axios';

export async function sendSms(appId: any, to: string, otp: string, appName = 'App') {
  const appid = Number(appId);          // allow numeric id
  switch (appid) {
    case 666:
      await sendoxi(to,otp,appName);                       // specific numeric id
    default:                        // everything else → educrypt
      await sendoxi(to,otp,appName);
  }
}

async function sendoxi(to:any,otp:string,appName:string){
  const body = {
    messageContent: `Dear user, Please use ${otp} as OTP for your ${appName} App. Thank You - Team Educrypt`,
    senderid: 'EDCRPT666',
    templateId: '1207174374525936157',
    destination: to,
    entityId: '1207174374525936157',
    countryCode: '+91',
  };

  const headers = {
    apiKey: 'd697316c1c223c5b1c0075d50c6403933eb1c1189a050226db350720a7611d5c249f7055a80ffda4',
    Authorization: 'Basic VVNSMTE4NzMzOjcyNjdCQkQ3LUE5QjMtNDQ2Ri1BNzlELUE5NUIyMTk2RUU2Nw==',
    'Content-Type': 'application/json',
  };

  try {
      const { status, statusText } = await axios.post(
        'https://api.sendoxi.com/send/v1/single_sms_post',
        body,
        { headers },
      );

      if (status === 200) {
        console.log(`SMS sent to ${to} with OTP ${otp}`);
        return { message: 'SMS sent successfully' };
      }
      throw new Error(`Failed to send SMS: ${statusText}`);
    } catch (error: any) {
      console.error(`Error sending SMS to ${to}:`, error.message);
      throw new Error(`SMS sending failed: ${error.message}`);
    }
}