import React, { useState } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
const ModalOverlay = styled.div`
  display: ${(props) => (props.show ? 'flex' : 'none')};
  position: fixed;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: right;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 10px;
  width: 400px;
  padding: 40px;
  margin-right:30px;
  margin-top: 50px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
  font-family:'Roboto'
`;

const CloseButton = styled.button`
  position: absolute;
  top: 13px;
  right: 13px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  
  &:hover {
    color: red;
  }
`;
const InviteWithEmailContainer=styled.div`
    display:flex;
    flex-direction :column;
    align-items:end;
`;
const SendInvitesButton=styled.div`
    padding: 5px;
    width: fit-content;
    background-color: rgba(16, 137, 143, 1);
    border: 1px solid rgba(16, 137, 143, 1);
    border-radius: 6px;
    color: white;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    margin-bottom: 20px;
`;
const EmailInput=styled.input`
    border: 0.5px solid rgba(16, 137, 143, 1);
    padding: 10px 8px;
    width: 100%;
    box-sizing: border-box;
    border-radius: 6px;
    margin-block: 10px;
    background-color: rgba(16, 137, 143, 0.05)
`;
const Title=styled.div`
    font-size: 20px;
    font-family: 'Roboto';
    font-weight: 500;
    margin-bottom: 20px;
    color: rgba(71, 75, 83, 1); 
`;
const DownloadTitle=styled.div`
    font-size: 20px;
    font-family: 'Roboto';
    font-weight: 500;
    margin-block: 10px;
    color: rgba(71, 75, 83, 1); 
`;
const ShareTitle=styled.div`
    font-size: 20px;
    font-family: 'Roboto';
    font-weight: 500;
    margin-block: 10px;
    color: rgba(71, 75, 83, 1); 
`;
const Hr=styled.hr`
    margin-bottom: 20px;
    z-index:3;
    height: 0.5px;
    background-color: rgba(87, 98, 114, 0.2);
    border: none;
`;
const IconsContainer=styled.div`
    display:flex;
    gap:20px;
    align-items:center;
`;
const Icon=styled.img`
    cursor:pointer;
`;
const DownloadButton=styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    background-color: rgba(199, 44, 136, 1);
    color: white;
    font-size: 14px;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
`;
const Container=styled.div`
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    align-items: center;
    margin-bottom: 20px;
`;
const ShareLinkButtonContainer=styled.div`
    display:flex;
    justify-content: end;
    margin-top: 10px;
    cursor:pointer;
`;
const ShareLinkButton=styled.div`
    display:flex;
    justify-content:center;
    align-items:center;
    gap: 3px;
    border: 1.5px solid rgba(16, 137, 143, 1);
    color: rgba(16, 137, 143, 1);
    border-radius: 6px;
    padding: 5px 10px;
    font-size: 14px;
    font-weight: 600;
`;
const SpanDownload=styled.span`
    font-size: 12px;
    font-weight:500;
    color: rgba(87, 98, 114, 0.7);
`;
const Span = styled.span`
    font-size: 13px;
    font-weight: 600;
    color: rgba(71, 75, 83, 0.8);
    margin-bottom: 10px;
`;

const SingleIconContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3px;
    opacity: ${(props) => (props.active ? 1 : 0.5)};
    cursor: pointer;
    border: 0.5px solid rgba(16, 137, 143, 0.5);
    border-radius: 4px;
    &:hover {
        border: 0.5px solid rgba(16, 137, 143, 1);
        opacity: 1;
    }
`;
const SpanLink=styled.span`
    font-size: 12px;
    color: rgba(87, 98, 114, 0.7);
`;
const ShareContainer=styled.div`
    display:flex;
    align-items:center;
    gap:5px;
`;
const Container2=styled.div`
    display:flex;
    align-items:center;
`;
const ShareModal = ({ show, onClose }) => {
    const [fileType,setFileType]=useState('pdf');
    const {content,activeTab}=useSelector(state=>state.content);

    
    const handleDownload = () => {
        const text = content[activeTab];
        
        if (!text) {
            alert("No content available to download!");
            return;
        }
    
        let blob, fileExtension;
    
        // Use switch statement to determine the file type and create the appropriate blob
        switch (fileType) {
            case 'pdf':
                // For PDF, set the MIME type to PDF
                blob = new Blob([text], { type: 'application/pdf' });
                fileExtension = '.pdf';
                break;
            case 'doc':
                blob = new Blob([text], { type: 'application/msword' });
                fileExtension = '.doc';
                break;
            case 'xls':
                blob = new Blob([text], { type: 'application/vnd.ms-excel' });
                fileExtension = '.xls';
                break;
            case 'pptx':
                blob = new Blob([text], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
                fileExtension = '.pptx';
                break;
            default:
                blob = new Blob([text], { type: 'text/plain' });
                fileExtension = '.txt';
        }
    
        const url = URL.createObjectURL(blob);
    
        // Create a temporary <a> element
        const link = document.createElement('a');
        link.href = url;
        link.download = `${activeTab}${fileExtension}`; 
        link.click();
    
        URL.revokeObjectURL(url);
    };
    
    
    
    return(<ModalOverlay onClick={onClose} show={show}>
        <ModalContainer onClick={(e)=>e.stopPropagation()}>
            <CloseButton onClick={onClose}>&times;</CloseButton>
            <Title>Share via email</Title>
            <Span>Invite with email</Span>
            <InviteWithEmailContainer>
                <EmailInput type="email" placeholder="name@domain.com..." />
                <SendInvitesButton>Send invites</SendInvitesButton>
            </InviteWithEmailContainer>
            <Hr />
            <DownloadTitle>Download</DownloadTitle>
            <SpanDownload>
            Choose the document type, then click 'Download' to get the complete file.
            For multiple pages, select them first and then click 'Download'
            </SpanDownload>
            <Container>
            <IconsContainer>
                        <SingleIconContainer
                            active={fileType === 'pdf'}
                            onClick={(e) => { e.stopPropagation(); setFileType('pdf'); }}>
                            <Icon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/pdfIcon.svg" alt="pdf icon" />
                        </SingleIconContainer>
                        <SingleIconContainer
                            active={fileType === 'doc'}
                            onClick={(e) => { e.stopPropagation(); setFileType('doc'); }}>
                            <Icon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/docIcon.svg" alt="doc icon" />
                        </SingleIconContainer>
                        <SingleIconContainer
                            active={fileType === 'xls'}
                            onClick={(e) => { e.stopPropagation(); setFileType('xls'); }}>
                            <Icon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/xlsIcon.svg" alt="xls icon" />
                        </SingleIconContainer>
                        <SingleIconContainer
                            active={fileType === 'pptx'}
                            onClick={(e) => { e.stopPropagation(); setFileType('pptx'); }}>
                            <Icon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/pptxIcon.svg" alt="pptx icon" />
                        </SingleIconContainer>
                    </IconsContainer>
                <Container2>
                <DownloadButton onClick={(e) => { e.stopPropagation(); handleDownload()}}>
                    Download
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DownloadDropDownArrow.svg" alt="Drop down arrow" />
                </DownloadButton>
                </Container2>
            </Container>
            <Hr />
            <ShareTitle>Share with link</ShareTitle>
                <ShareContainer>
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/WarnIcon.svg" alt="warning icon" />
                <SpanLink>
                    Room link will not change when room sharing permissions change
                </SpanLink>
                </ShareContainer>
            <ShareLinkButtonContainer>
                <ShareLinkButton>
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CopyLinkIcon.svg" height={15} alt="copy link icon" />
                    Copy link
                </ShareLinkButton>
            </ShareLinkButtonContainer>
        </ModalContainer>
    </ModalOverlay>
);};

ShareModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ShareModal;
