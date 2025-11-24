import { Resend } from "resend";

const resend = new Resend('re_5af8NqMx_B3BcxGjbuoB8yXtqWsjAEurm');

export async function POST(request: Request) {
    const { name, email, message } = await request.json();

    try { 
        await resend.emails.send({
         from: 'postcard@yourdomain.com', // Replace with your domain? 
         to: 'shannonjgray@proton.me',
         subject:'Digital Postcard from ' + name,
         text: `${message}\n\nFrom: ${name}\nEmail: ${email}`,
    })

    return Response.json({ message: 'Postcard sent successfully' }, { status: 200 });
    } catch (error) {
        return Response.json({ message: 'Failed to send postcard' }, { status: 500 });
    }
}
