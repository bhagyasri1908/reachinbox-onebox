import { ImapFlow } from 'imapflow';

export async function startIMAPConnection() {
  const client = new ImapFlow({
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER!,
      pass: process.env.EMAIL_PASS!
    }
  });

  await client.connect();
  await client.mailboxOpen('INBOX');
  console.log('Connected to inbox...');

  client.on('exists', async () => {
    console.log('New mail detected!');
    // Fetch latest email
    for await (let msg of client.fetch('*', { envelope: true, source: true })) {
      console.log(msg.envelope.subject);
    }
  });
}
