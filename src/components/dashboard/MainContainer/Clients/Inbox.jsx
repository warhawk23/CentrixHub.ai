import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import EmojiPicker from "emoji-picker-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBold, faItalic, faUnderline } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";

const InboxContainer = styled.div`
  width: 360px;
  height: 100vh;
  background: #ffffff;
  position: fixed;
  right: 0;
  top: 0;
  box-shadow: -2px 0 5px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  font-family: "Roboto", sans-serif;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
`;

const HeaderIcon = styled.img`
  width: 24px;
  height: 24px;
  margin-right: 8px;
`;

const HeaderTitle = styled.div`
  font-size: 18px;
  font-weight: 500;
  color: #333333;
`;

const CloseButton = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  cursor: pointer;

  img {
    width: 24px;
    height: 24px;
  }
`;
const MessageList = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
`;

const MessageItem = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 16px;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1);
`;

const MessageHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

const AvatarCircle = styled.div`
  width: 40px;
  height: 34px;
  border-radius: 50%;
  background-color: #c72c88;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin-right: 12px;
`;

const MessageDetails = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

const Name = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #333333;
`;

const Time = styled.div`
  font-size: 12px;
  color: #999999;
`;

const MessageText = styled.div`
  background: rgba(16, 137, 143, 0.1);
  padding: 1px 12px;
  border-radius: 8px;
  margin-top: 8px;
  font-size: 14px;
  color: #333333;
`;

const ReplySection = styled.div`
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: end;
  font-size: small;
  color: #10898f;
  cursor: pointer;

  img {
    width: 14px;
    height: 14px;
    margin-right: 6px;
  }
`;

const EditorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px 4px;
  margin: 10px;
`;

const EditorContainer = styled.div`
  border: 1px solid
    ${(props) => (props.isFocused ? "rgba(16, 137, 143, 1)" : "#e0e0e0")};
  border-radius: 10px;
  height: 100px;
  overflow-y: auto;

  .ql-container {
    height: 100%;
    border: none;
  }

  .ql-editor {
    padding: 10px;
    font-family: "Roboto", sans-serif;
    font-size: 14px;
    line-height: 1.5;
    min-height: 60px;
    max-height: 60px;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .ql-editor::-webkit-scrollbar {
    width: 6px;
  }

  .ql-editor::-webkit-scrollbar-thumb {
    background: #cccccc;
    border-radius: 3px;
  }

  .ql-editor::-webkit-scrollbar-thumb:hover {
    background: #b3b3b3;
  }

  .ql-editor::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
`;

const ToolbarContainer = styled.div`
  .ql-toolbar {
    background: rgba(16, 137, 143, 0.15);
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    padding: 4px 0;
  }

  .ql-toolbar .ql-formats {
    display: flex;
    align-items: center;
    gap: 1.5px;
  }

  .ql-toolbar .ql-formats button {
    color: #666666;
    background: none;
    border: none;
    cursor: pointer;
    transition: color 0.2s ease-in-out, background-color 0.2s ease-in-out;
    outline: none;
    font-size: 15px;
    width: 17px;
    height: 17px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2px;
  }

  .ql-toolbar .ql-formats button:hover {
    color: #10898f !important;
  }

  .ql-toolbar .ql-formats .ql-active {
    color: #10898f !important;
  }
  button:hover .ql-stroke,
  .ql-picker-label:hover .ql-stroke {
    fill: none;
    stroke: #10898f !important;
  }

  .ql-active .ql-stroke {
    fill: none;
    stroke: #10898f !important;
  }

  button:hover .ql-fill,
  .ql-picker-label:hover .ql-fill {
    fill: #10898f !important;
    stroke: none;
  }

  .ql-active .ql-fill {
    fill: #10898f !important;
    stroke: none;
  }
    button .ql-stroke {
    fill: none;
    stroke: #6e6d6d !important;
 }
  .ql-toolbar .ql-formats button:focus {
    outline: none;
  }

  .ql-toolbar img {
    width: 12px; /* Reduce icon size */
    height: 12px; /* Reduce icon size */
  }
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
`;

const CancelButton = styled.button`
  width: 30%;
  height: 40px;
  background-color: #ffffff;
  color: #333333;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: #f7f7f7;
  }
`;

const SendButton = styled.button`
  width: 30%;
  height: 40px;
  background-color: #10898f;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: rgb(8, 81, 84);
  }
`;
const EmojiPickerWrapper = styled.div`
  position: absolute;
  bottom: 120px; /* Adjust position */
  right: 20px;
  z-index: 1000;
`;
const InputBox = styled.div`
font-size: small;
`;
const InputWrapper = styled.div`
height : 28px;
margin : 12px;
border : 1px solid #10898F;
padding: ${(props) => (props.isEmpty ? '8px 12px 0px 12px' : '8px 12px')};
border-radius: 8px;
`;

const Inbox = ({ setInbox, inbox }) => {
  const [messages, setMessages] = useState([]);
  const mainEditorRef = useRef(null);
  const mainQuillRef = useRef(null);
  const replyEditorRefs = useRef({});
  const toolbarRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [activeReplyIndex, setActiveReplyIndex] = useState(null);
  const [showReplyEmojiPicker, setShowReplyEmojiPicker] = useState({});
  const [show, setShow] = useState(false)
  const [isFocused, setIsFocused] = useState(false);
  const [isFocused2, setIsFocused2] = useState(false);
  const receiverId= useSelector((state)=>state.client.clientId)
  const userId = localStorage.getItem('senderId')
  const chatId = useSelector((state)=> state.client.chatId)
  const [messageId, setMessageId] = useState('')
  const [fetchTrigger, setFetchTrigger] = useState(0)
  const toggleReplyBox = (index) => {
    setActiveReplyIndex(activeReplyIndex === index ? null : index);
  };
  const handlegetMessage= async()=>{
    setShow(true)
    try{
      const response= await axios.get(`https://dev-backend.centrixhub.ai/api/chats/message/${chatId}`)
      if(response.data.status === "success"){
        console.log('Get messages Successfully', response.data)
        setMessages(response.data.result)
      }
    }catch(err){
      console.log(err)
    }
  }
useEffect(()=>{ 
handlegetMessage() 
},[chatId, fetchTrigger])

  useEffect(() => {
    if (mainEditorRef.current && !mainQuillRef.current) {
      mainQuillRef.current = new Quill(mainEditorRef.current, {
        theme: "snow",
        placeholder: "Type your message here...",
        modules: {
          toolbar: toolbarRef.current,
        },
      });
      return;
    }
    if (!show) {
      mainQuillRef.current = new Quill(mainEditorRef.current, {
        theme: "snow",
        placeholder: "Type your message here...",
        modules: {
          toolbar: toolbarRef.current,
        },
      });
      return;
    }
  }, [show]);
  useEffect(() => {
    if (activeReplyIndex !== null) {
      const replyEditorContainer = document.getElementById(
        `reply-editor-${activeReplyIndex}`
      );

      if (replyEditorContainer) {
        if (replyEditorRefs.current[activeReplyIndex]) {
          replyEditorRefs.current[activeReplyIndex].off("text-change");
          replyEditorRefs.current[activeReplyIndex] = null;
        }

        replyEditorRefs.current[activeReplyIndex] = new Quill(
          replyEditorContainer,
          {
            theme: "snow",
            placeholder: "Type your reply here...",
            modules: {
              toolbar: toolbarRef.current,
            },
          }
        );

        replyEditorRefs.current[activeReplyIndex].focus();
      }
    }
  }, [activeReplyIndex, show]);

const handleSendMessage = async()=> {
  const content = mainQuillRef.current.root.innerHTML;
  setFetchTrigger((prev) => prev + 1); // Trigger refetch
  if (content.trim() !== "<p><br></p>") {
    const newMessage = {
      chatId: chatId, 
      senderId: userId, 
      text: content,
      receiverId: receiverId, 
    };
    try{
      const response = await axios.post(`https://dev-backend.centrixhub.ai/api/chats/message`,newMessage);
      if(response.data.status === "success"){
        setMessageId(response.data.result.messageId)
        toast.success(response.data.message);
        setMessages((prevMessages) => [...prevMessages, newMessage]);
        mainQuillRef.current.root.innerHTML = "";
        setShow(true);
      }
      else{
        console.log("Error sending message")
      }
      
    }catch(err){
      console.log("Failed to send Message", err)
    }

  }
};
console.log('message Id', messageId)
  const handleSendReply = async (index) => {
    setFetchTrigger((prev) => prev + 1); // Trigger refetch
    const replyEditor = replyEditorRefs.current[index];
    if (!replyEditor) return;

    const content = replyEditor.root.innerHTML;
    if (content.trim() !== "<p><br></p>") {
      const newReply = {
        chatId: chatId, 
        senderId: userId,
        text: content,
        receiverId: receiverId, 
        replyOf: messageId,
      };
      try{
        const response = await axios.post(`https://dev-backend.centrixhub.ai/api/chats/message`, newReply);
        if(response.data.status === "success"){
          toast.success(response.data.message);

          setMessages((prevMessages) => {
            const updatedMessages = [...prevMessages];
            updatedMessages[index].replies = [
              ...(updatedMessages[index].replies || []),
              newReply,
            ];
            return updatedMessages;
          });
        }
      }catch(err){
        console.log("Error sending reply", err)
      }

      replyEditor.root.innerHTML = "";
    }

    toggleReplyBox(null);
  };
  const handleCancel = () => {
    if (mainQuillRef.current) {
      mainQuillRef.current.root.innerHTML = "";
    }
    setShowEmojiPicker(false);
  };
  const getInitials = (name) => {
    if (!name || typeof name !== 'string') {
      return ''; // Return empty string if name is undefined or not a string
    }
  
    return name
      .split(" ")
      .map((n) => n[0].toUpperCase()) // Optionally, you can make initials uppercase
      .join("");
  };
  const handleEmojiClick = (emojiObject, editor) => {
    const quill =
      editor === "main"
        ? mainQuillRef.current
        : replyEditorRefs.current[editor];

    if (!quill) return;

    // Get the current selection
    const range = quill.getSelection(true); // Get selection with fallback

    if (!range) {
      console.error("No selection range available.");
      return;
    }

    const cursorPosition = range.index; // Current cursor position

    // Check if there's valid content at the cursor position
    const editorContent = quill.root.innerHTML.trim();

    // If the editor is empty or contains the default blank line, clear it
    if (editorContent === "<p><br></p>" || editorContent === "") {
      quill.root.innerHTML = ""; // Clear the editor
    }

    // Insert emoji at the cursor position
    quill.insertText(cursorPosition, emojiObject.emoji);
    quill.setSelection(cursorPosition + emojiObject.emoji.length); // Move cursor after the emoji

    // Close the emoji picker
    if (editor === "main") {
      setShowEmojiPicker(false);
    } else {
      setShowReplyEmojiPicker((prev) => ({ ...prev, [editor]: false }));
    }
  };

  return (
    <InboxContainer>
            <Toaster position="top-right" reverseOrder={false} />
      <CloseButton onClick={() => setInbox(false)}>
        <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/cross-circle.svg" alt="Close" />
      </CloseButton>
      <Header>
        <HeaderIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/inbox.svg" alt="Chat Icon" />
        <HeaderTitle>Inbox</HeaderTitle>
      </Header>
      <MessageList>
      {messages
  .filter((message) => !message.replyOf) // Only parent messages
  .map((parentMessage, index) => (
    <MessageItem key={parentMessage._id}>
      {/* Parent Message Display */}
      <MessageHeader onClick={()=>alert(parentMessage._id)}>
        <AvatarCircle>{getInitials(parentMessage.senderId.username)}</AvatarCircle>
        <MessageDetails>
          <Name>{parentMessage.senderId.username}</Name>
          <Time>{new Date(parentMessage.createdAt).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })}</Time>
        </MessageDetails>
      </MessageHeader>
      <MessageText dangerouslySetInnerHTML={{ __html: parentMessage.text }} />

      {/* Replies Display */}
      {messages
        .filter((reply) => reply.replyOf === parentMessage._id) // Replies for the current parent
        .map((reply) => (
          <div key={reply._id} style={{ marginLeft: "20px", marginTop: "10px" }}>
            <MessageHeader>
              <AvatarCircle>{getInitials(reply.senderId.username)}</AvatarCircle>
              <MessageDetails>
                <Name>{reply.senderId.username}</Name>
                <Time>{new Date(reply.createdAt).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })}</Time>
              </MessageDetails>
            </MessageHeader>
            <MessageText dangerouslySetInnerHTML={{ __html: reply.text }} />
          </div>
        ))}

            <ReplySection onClick={() => {toggleReplyBox(index); setShow(true); }}>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Reply.svg" alt="Reply Icon" />
              <span onClick={()=>setMessageId(parentMessage._id)}>Reply</span>
            </ReplySection>

            {activeReplyIndex === index && (
              <EditorWrapper>
                <EditorContainer 
                isFocused={isFocused2}
                onFocus={() => setIsFocused2(true)}
                onBlur={() => setIsFocused2(false)}
                tabIndex="0" // Makes the div focusable
                >
                  <div id={`reply-editor-${index}`} />
                </EditorContainer>
                <ToolbarContainer>
                  <div
                    ref={toolbarRef}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="ql-formats">
                    <button className="ql-bold" ><FontAwesomeIcon icon={faBold}/></button>
              <button className="ql-italic" ><FontAwesomeIcon icon={faItalic}/></button>
              <button className="ql-underline" ><FontAwesomeIcon icon={faUnderline}/></button>
                      <button className="ql-list" value="ordered" />
                      <button className="ql-list" value="bullet" />
                      <button className="ql-link" />
                      <button className="ql-code-block" />
                      <button className="ql-blockquote" />
                    </span>
                    <span className="ql-formats">
                      <button className="ql-at">
                        <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/%40Icon.svg" alt="AtIcon Icon" />
                      </button>
                      <button className="ql-at">
                        <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AttachmentIcon.svg" alt="Attachment Icon" />
                      </button>
                      <button
                        className="ql-emoji"
                        onClick={() =>
                          setShowReplyEmojiPicker((prev) => ({
                            ...prev,
                            [index]: !prev[index],
                          }))
                        } // Toggle reply emoji picker visibility
                      >
                        <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/EmojiIcon.svg" alt="Reply Icon" />
                      </button>
                    </span>
                  </div>
                </ToolbarContainer>
                {/* Render emoji picker for the active reply editor */}
                {showReplyEmojiPicker[index] && (
                  <EmojiPickerWrapper>
                    <EmojiPicker
                      onEmojiClick={(emojiObject) =>
                        handleEmojiClick(emojiObject, index)
                      } // Pass reply editor index
                    />
                  </EmojiPickerWrapper>
                )}
                <ButtonRow>
                  <CancelButton onClick={() => toggleReplyBox(index)}>
                    Cancel
                  </CancelButton>
                  <SendButton onClick={() => handleSendReply(index)}>
                    Reply
                  </SendButton>
                </ButtonRow>
              </EditorWrapper>
            )}
          </MessageItem>
        ))}
      </MessageList>
      {show ? (
        <>
        <InputWrapper isEmpty={messages.length === 0} onClick={()=> setShow(false)} style={{display: 'flex', justifyContent: "space-between"}}>
        <InputBox >New Message</InputBox>
        <div >
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/%40Icon.svg" alt="AtIcon Icon" height={13} />
              
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AttachmentIcon.svg" alt="Attachment Icon" height={13} style={{paddingLeft: '12px'}} />
              
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/EmojiIcon.svg" alt="Reply Icon" height={13} style={{paddingLeft: '12px'}} />
              
            </div>
            </InputWrapper>
            </>
      ) :(
        <EditorWrapper>
        <EditorContainer
        isFocused={isFocused}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        tabIndex="0" // Makes the div focusable
        >
          <div ref={mainEditorRef} />
        </EditorContainer>
        <ToolbarContainer>
          <div
            ref={toolbarRef}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span className="ql-formats">
              <button className="ql-bold" />
              <button className="ql-italic"/> 
              <button className="ql-underline"/> 
              <button className="ql-strike"/>
              <button className="ql-list" value="ordered" />
              <button className="ql-list" value="bullet" />
              <button className="ql-link" />
              <button className="ql-code-block" />
              <button className="ql-blockquote" />
            </span>
            <span className="ql-formats">
              <button className="ql-at">
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/%40Icon.svg" alt="AtIcon Icon" />
              </button>
              <button className="ql-at">
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AttachmentIcon.svg" alt="Attachment Icon" />
              </button>
              <button
                className="ql-emoji"
                onClick={() => setShowEmojiPicker((prev) => !prev)}
              >
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/EmojiIcon.svg" alt="Reply Icon" />
              </button>
            </span>
          </div>
        </ToolbarContainer>
        {showEmojiPicker && (
          <EmojiPickerWrapper>
            <EmojiPicker
              onEmojiClick={
                (emojiObject) => handleEmojiClick(emojiObject, "main") // Pass "main" for main editor
              }
            />
          </EmojiPickerWrapper>
        )}

        <ButtonRow>
          <CancelButton onClick={handleCancel}>Cancel</CancelButton>
          <SendButton onClick={handleSendMessage}>Send</SendButton>
        </ButtonRow>
      </EditorWrapper>
      )}

    </InboxContainer>
  );
};

export default Inbox;
