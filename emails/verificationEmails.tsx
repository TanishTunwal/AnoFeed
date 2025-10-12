import * as React from 'react';
import {Head,Html,Font,Preview,Heading,Row,Section,Text} from "@react-email/components"
interface VerificationEmailProps {
    username: string;
    otp: string;
}

export default function VerificationEmail({ username, otp }: VerificationEmailProps) {
    return (
        <Html lang="en" dir="ltr">
            <Head>
                <title>Verification Code</title>
                <Font
                    fontFamily="Roboto"
                    fallbackFontFamily="Verdana"
                    webFont={{
                        url: 'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kq.woff2',
                        format: 'woff2'
                    }}
                    fontWeight={400}
                    fontStyle="normal"
                />
            </Head>
            <Preview>Your verification code for AnoFeed</Preview>
            <Section style={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
                <Section style={{ 
                    backgroundColor: 'white', 
                    padding: '40px', 
                    borderRadius: '8px',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    <Row>
                        <Heading as="h2" style={{ textAlign: 'center', marginBottom: '30px' }}>
                            Hello {username},
                        </Heading>
                    </Row>
                    <Row>
                        <Text>
                            Thank you for registering with <strong>AnoFeed</strong>. To complete your registration, 
                            please use the following verification code:
                        </Text>
                    </Row>
                    <Row>
                        <Text 
                            style={{
                                fontSize: '32px',
                                fontWeight: 'bold',
                                textAlign: 'center',
                                color: '#000',
                                backgroundColor: '#f4f4f4',
                                padding: '12px 24px',
                                borderRadius: '4px',
                                letterSpacing: '6px',
                                margin: '20px 0',
                                display: 'block'
                            }}
                        >
                            {otp}
                        </Text>
                    </Row>
                    <Row>
                        <Text style={{ color: '#666', fontSize: '14px', margin: '15px 0' }}>
                            If you did not request this verification code, please ignore this email.
                        </Text>
                    </Row>
                    <Row>
                        <Text style={{ color: '#666', fontSize: '14px', margin: '15px 0' }}>
                            This code will expire in 10 minutes for your security.
                        </Text>
                    </Row>
                    <Row>
                        <Text style={{ color: '#888', fontSize: '12px', marginTop: '30px' }}>
                            Best regards,<br />
                            The AnoFeed Team
                        </Text>
                    </Row>
                </Section>
            </Section>
        </Html>
    );
}