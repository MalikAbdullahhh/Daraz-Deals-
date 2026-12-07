import React, { useState } from 'react';
import styled from 'styled-components';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaCheckCircle } from 'react-icons/fa';
import { sendContact } from '../lib/fw-contact';

const ContactUs: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    const res = await sendContact('daraz-deals', { name, email, subject, message });
    setSending(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSubmitted(true);
    // Reset form after submission
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    
    // Reset the submitted state after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <Container>
      <PageHeader>
        <HeaderTitle>Contact Us</HeaderTitle>
        <HeaderText>We're here to help with any questions or concerns</HeaderText>
      </PageHeader>

      <Content>
        <ContactInfoSection>
          <SectionTitle>Contact Information</SectionTitle>
          <ContactInfoGrid>
            <InfoCard>
              <InfoIcon>
                <FaMapMarkerAlt />
              </InfoIcon>
              <InfoTitle>Who runs this site</InfoTitle>
              <InfoText>
                An independent project by Abdullah Malik <br />
                at Fluxwright, Pakistan
              </InfoText>
            </InfoCard>

            <InfoCard>
              <InfoIcon>
                <FaPhone />
              </InfoIcon>
              <InfoTitle>Orders on Daraz</InfoTitle>
              <InfoText>Contact Daraz customer care</InfoText>
              <InfoSubText>Orders, payments and returns are handled on daraz.pk</InfoSubText>
            </InfoCard>

            <InfoCard>
              <InfoIcon>
                <FaEnvelope />
              </InfoIcon>
              <InfoTitle>Email</InfoTitle>
              <InfoText>Use the form below</InfoText>
              <InfoSubText>For questions about this website or a deal</InfoSubText>
            </InfoCard>

            <InfoCard>
              <InfoIcon>
                <FaClock />
              </InfoIcon>
              <InfoTitle>Working Hours</InfoTitle>
              <InfoText>Monday - Saturday: 9:00 AM - 6:00 PM</InfoText>
              <InfoSubText>Closed on Sundays and Public Holidays</InfoSubText>
            </InfoCard>
          </ContactInfoGrid>
        </ContactInfoSection>

        <FormSection>
          <SectionTitle>Send Us a Message</SectionTitle>
          
          {submitted ? (
            <SuccessMessage>
              <FaCheckCircle />
              <p>Thank you for contacting us! We'll get back to you shortly.</p>
            </SuccessMessage>
          ) : (
            <ContactForm onSubmit={handleSubmit}>
              <InputGroup>
                <Label htmlFor="name">Your Name</Label>
                <Input 
                  id="name"
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email"
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="subject">Subject</Label>
                <Input 
                  id="subject"
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="message">Message</Label>
                <TextArea 
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </InputGroup>
              
              {error && <p role="alert" style={{ color: '#d32f2f', margin: '0 0 12px', fontSize: 14 }}>{error}</p>}
              <SubmitButton type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</SubmitButton>
            </ContactForm>
          )}
        </FormSection>
      </Content>
      
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  width: 100%;
`;

const PageHeader = styled.div`
  background-color: ${props => props.theme.colors.primary};
  padding: 50px 0;
  text-align: center;
  color: white;
`;

const HeaderTitle = styled.h1`
  font-size: 36px;
  margin-bottom: 10px;
`;

const HeaderText = styled.p`
  font-size: 18px;
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 50px ${props => props.theme.spacing.md};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    padding: 30px ${props => props.theme.spacing.md};
  }
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 25px;
  color: ${props => props.theme.colors.text};
`;

const ContactInfoSection = styled.div``;

const ContactInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const InfoIcon = styled.div`
  font-size: 24px;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 15px;
`;

const InfoTitle = styled.h3`
  font-size: 18px;
  margin-bottom: 10px;
  color: ${props => props.theme.colors.text};
`;

const InfoText = styled.p`
  font-size: 15px;
  color: ${props => props.theme.colors.text};
  line-height: 1.5;
`;

const InfoSubText = styled.p`
  font-size: 13px;
  color: ${props => props.theme.colors.textLight};
  margin-top: 5px;
`;

const FormSection = styled.div``;

const ContactForm = styled.form`
  background-color: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const InputGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 15px;
  color: ${props => props.theme.colors.text};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 4px;
  font-size: 15px;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 4px;
  font-size: 15px;
  resize: vertical;
  min-height: 150px;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

const SubmitButton = styled.button`
  background-color: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  padding: 12px 25px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: ${props => props.theme.colors.secondary};
  }
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  background-color: #e8f5e9;
  border-radius: 8px;
  padding: 25px;
  
  svg {
    color: #4caf50;
    font-size: 24px;
    margin-right: 15px;
  }
  
  p {
    font-size: 16px;
    color: #2e7d32;
  }
`;

const MapSection = styled.div`
  width: 100%;
  margin-top: 50px;
`;

export default ContactUs; 